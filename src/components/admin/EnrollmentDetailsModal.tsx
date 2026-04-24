import type { Enrollment } from '../../types/enrollment';
import { ENROLLMENT_STATUS_LABELS } from '../../utils/constants';
import { formatDateTime } from '../../utils/formatters';
import { Modal } from '../ui/Modal';

interface EnrollmentDetailsModalProps {
  enrollment: Enrollment | null;
  onClose: () => void;
}

export function EnrollmentDetailsModal({ enrollment, onClose }: EnrollmentDetailsModalProps) {
  return (
    <Modal isOpen={!!enrollment} onClose={onClose} title="Detalhes da inscrição">
      {enrollment ? (
        <div className="grid gap-3 text-sm text-slate-200 md:grid-cols-2">
          <p><strong>Nome:</strong> {enrollment.nome}</p>
          <p><strong>CPF:</strong> {enrollment.cpf}</p>
          <p><strong>WhatsApp:</strong> {enrollment.whatsapp}</p>
          <p><strong>E-mail:</strong> {enrollment.email}</p>
          <p><strong>Curso:</strong> {enrollment.cursoInteresse}</p>
          <p><strong>Turno:</strong> {enrollment.turnoPreferencia}</p>
          <p><strong>Cidade:</strong> {enrollment.cidade}</p>
          <p><strong>Status:</strong> {ENROLLMENT_STATUS_LABELS[enrollment.status]}</p>
          <p><strong>Criado em:</strong> {formatDateTime(enrollment.criadoEm)}</p>
          <p><strong>Origem:</strong> {enrollment.origem || 'Não informado'}</p>
          <p className="md:col-span-2"><strong>Observações:</strong> {enrollment.observacoes || 'Sem observações'}</p>
        </div>
      ) : null}
    </Modal>
  );
}
