'use server'

import stream from 'stream'
import { revalidatePath } from 'next/cache'
import cloudinary from '@/lib/cloudinary'
import crypto from 'crypto'
import { prisma } from '@/lib/prisma'

interface ICloudinaryUploadResult {
    asset_id?: string,
    public_id?: string,
    version?: number,
    format?: string,
    resource_type?: string,
    created_at?: string,
    bytes?: number,
    secure_url?: string,
    [key: string]: any  //Para ignorar campos extras que nao quero tipar
}

async function uploadFile(formData: FormData) {
    // 1. Pega o arquivo do form
    const file = formData.get('file') as File

    // 2. Converte o arquivo em buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // 3. Cria o upload para o Cloudinary via stream
    const upload = cloudinary.uploader.upload_stream(
        { folder: 'cg' }, // pasta onde o arquivo vai ficar
        (error, result) => {
            if (error) throw error
            return result
        }
    )

    // 4. Cria um stream em memória e envia o buffer para o Cloudinary
    const stream = require('stream')
    const passthrough = new stream.PassThrough()
    passthrough.end(buffer)
    passthrough.pipe(upload)

    // 5. Opcional: revalida rotas para atualizar a página automaticamente
    revalidatePath('/')
}

export async function uploadToCloudinary(file: File, folder: string): Promise<ICloudinaryUploadResult> {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            { folder },
            (error, result) => {
                if (error) return reject(error)
                resolve(result as ICloudinaryUploadResult)
            }
        )

        file.arrayBuffer()
            .then(arrayBuffer => {
                const buffer = Buffer.from(arrayBuffer)
                const streamRes = new stream.PassThrough()
                streamRes.end(buffer)
                streamRes.pipe(uploadStream)
            })
            .catch(reject)
    })
}

async function uploadFiles(files: File[], casaId: string): Promise<ICloudinaryUploadResult[]> {
    // const files = formData.getAll('files') as File[] 
    // // "files" é o name do input
    const folder = 'sara' // pasta para onde vao os arquivos no cloudinary

    const uploads = await Promise.all(
        files.map(file => uploadToCloudinary(file, folder))
    )


    // Save no banco
    await Promise.all(
        uploads.map(file => {
            // ImageStore({
            //     casaId,
            //     fileId: file?.public_id || '',
            //     url: file?.secure_url || ''
            // })
        })
    )

    // console.log({ uploads })

    // opcional: revalida cache da página onde os arquivos aparecem
    revalidatePath('/')

    return uploads // cada item contém public_id, secure_url, etc.
}

export async function deleteFile(publicId: string) {
    await cloudinary.uploader.destroy(publicId)
}

export async function getCloudinarySignature() {
    const timestamp = Math.round(new Date().getTime() / 1000)

    // credenciais do Cloudinary
    const apiSecret = process.env.CLOUDINARY_API_SECRET as string
    const apiKey = process.env.CLOUDINARY_API_KEY as string
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME as string

    // String de assinatura padrão Cloudinary
    const signature = crypto
        .createHash('sha1')
        .update(`timestamp=${timestamp}${apiSecret}`)
        .digest('hex')

    return { timestamp, signature, apiKey, cloudName }
}

// <form action={uploadFile}>
//   <input type="file" name="file" />
//   <button type="submit">Upload</button>
// </form>


//  uploads: [
//     {
//       asset_id: 'af4862d0eb971c3d039a3f1bb5528257',
//       public_id: 'sara/yxsv16ssibmllu0ocsrk',
//       version: 1757979096,
//       version_id: '73169dd1cff5fba5e7896b28081a5cf1',
//       signature: '4eabfda84180f92b47c46311e3a69cea31d04cd9',
//       width: 676,
//       height: 1201,
//       format: 'jpg',
//       resource_type: 'image',
//       created_at: '2025-09-15T23:31:36Z',
//       tags: [],
//       bytes: 123310,
//       type: 'upload',
//       etag: '3321ae110d93c82f18cda214481c29fa',
//       placeholder: false,
//       url: 'http://res.cloudinary.com/dxw3nomog/image/upload/v1757979096/sara/yxsv16ssibmllu0ocsrk.jpg',
//       secure_url: 'https://res.cloudinary.com/dxw3nomog/image/upload/v1757979096/sara/yxsv16ssibmllu0ocsrk.jpg',
//       asset_folder: 'sara',
//       display_name: 'yxsv16ssibmllu0ocsrk',
//       original_filename: 'file',
//       api_key: '648636973872933'
//     },
//     {
//       asset_id: '67a10e50775255969d35bc8de43b1398',
//       public_id: 'sara/mwnnho2jblgaaedpxetn',
//       version: 1757979095,
//       version_id: '9ec77012d20970e85d3c64e9fdbac99a',
//       signature: 'c7488674d0907d165383392901dab774144d25ea',
//       width: 1050,
//       height: 476,
//       format: 'jpg',
//       resource_type: 'image',
//       created_at: '2025-09-15T23:31:35Z',
//       tags: [],
//       bytes: 52718,
//       type: 'upload',
//       etag: '6743c49db3c5e09940ebf14a1c266a6e',
//       placeholder: false,
//       url: 'http://res.cloudinary.com/dxw3nomog/image/upload/v1757979095/sara/mwnnho2jblgaaedpxetn.jpg',
//       secure_url: 'https://res.cloudinary.com/dxw3nomog/image/upload/v1757979095/sara/mwnnho2jblgaaedpxetn.jpg',
//       asset_folder: 'sara',
//       display_name: 'mwnnho2jblgaaedpxetn',
//       original_filename: 'file',
//       api_key: '648636973872933'
//     }
//   ]

export async function createImage(url: string, fileId: string, productid: string, position: number) {
    try {
        const data = await prisma.productImages.create({
            data: {
                url,
                fileId,
                productid,
                position
            }
        })
        return { success: true, data }
    } catch (error) {
        return { success: false, error: (error as Error).message || "Erro ao salvar IMG" }
    }
}