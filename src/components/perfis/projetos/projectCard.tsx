import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Project, ProjectShow } from "@/types"
import { compareAsc, formatDistanceToNow } from "date-fns"
import { pt } from "date-fns/locale/pt"
import { motion } from "framer-motion"
import { Eye, Loader2, Pencil, Trash2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface ProjectInteface {
  project: ProjectShow
  loading?: boolean
  handleDelete?: (id: string) => Promise<void>
  img?: boolean
  showOnly?: boolean
  isShow?: boolean
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  hover: { scale: 1.02 },
  tap: { scale: 0.98 },
}

export const ProjectCard: React.FC<ProjectInteface> = ({ project, loading, handleDelete, img, showOnly, isShow }) => {
  return (
    <motion.div
      key={project.id}
      variants={cardVariants}
      whileHover="hover"
      whileTap="tap"
      className="rounded-xl shadow-2xl overflow-hidden flex flex-col bg-card m-4"
    >
      <p className="p-2 mx-4 text-xs text-muted-foreground">
        Atualizado {formatDistanceToNow(project.updatedAt, { locale: pt, addSuffix: true, includeSeconds: true })}
      </p>
      {img ?
        <div className="relative h-48 w-full">
          <Image
            src={project.imagem || "/images/favicon1.png"}
            alt={project.titulo}
            fill
            className="object-cover"
          />
        </div>
        : undefined}

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <p className="my-2"> <span className="text-xs px-2 py-0.5 bg-muted rounded-full text-muted-foreground" >{project.categoria?.name} </span> </p>

          <h3 className="text-lg font-semibold text-primary">
            {project.titulo || "Sem título"}
          </h3>

          <p className="text-sm text-muted-foreground mt-2">
            {project.descricao || "Sem descrição disponível."}
          </p>

          {project.skills && project.skills.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-3">
              {project.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="text-xs px-2 py-0.5 bg-muted rounded-full text-muted-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}

          <div className="mt-3 text-sm text-muted-foreground space-y-1">
            <p>
              <strong>Serviço:</strong> {project.tipoServico || "Remoto"}
            </p>
            <p>
              <strong>Dificuldade:</strong> {project.nivelDificuldade || "Básico"}
            </p>
            <p>
              <strong>Status:</strong> <Badge variant={'secondary'}>{project.status || "Aberto"}</Badge>
            </p>
            {project.orcamento ? (
              <p>
                <strong>Orçamento:</strong> {project.orcamento.toLocaleString('AOA', { style: 'currency', currency: 'AOA' })}
              </p>
            ) : undefined}
            {project.prazoEntrega && (
              <p>
                <strong>Prazo: </strong>
                {compareAsc(project.prazoEntrega, new Date()) < -1 ? <Badge variant={'destructive'} className="px-2"> Expirado</Badge> :
                  <span>
                    até {project.prazoEntrega.toLocaleDateString('AOA', {
                      year: 'numeric',
                      month: 'long',
                      weekday: 'long',
                      day: 'numeric',
                    })}
                  </span>
                }
                <span></span>
              </p>
            )}
            {project.localizacao != 'Não Aplicavél' && (
              <p>
                <strong>Localização:</strong> {project.localizacao}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 mt-4">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary underline"
            >
              Ver projeto
            </a>
          )}

          {!showOnly && project.status == 'OPEN' || project.status == 'CANCELLED' ?
            <>
              <Button
                size="icon"
                variant="outline"
                className="ml-auto"
                disabled={loading}
                onClick={() => handleDelete?.(project.id)}
              >
                {loading ? <Loader2 className="animate-spin" /> : <Trash2 className="w-4 h-4" />}
              </Button>

              <Link href={`/settings/projetos/${project.id}`}>
                <Button size="icon" variant="outline" disabled={loading}>
                  <Pencil className="w-4 h-4" />
                </Button>
              </Link>
            </> : undefined}

          {isShow ?
            <>
              <Link href={`/projeto/${project.id}`}>
                <Button variant="default" disabled={loading} className="flex items-center justify-center space-x-2">
                  Saber Mais
                  <Eye className="w-4 h-4" />
                </Button>
              </Link>
            </> : undefined}
        </div>
      </div>
    </motion.div>

  )
} 