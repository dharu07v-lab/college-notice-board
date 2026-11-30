import React from 'react';
import { Notice } from '../../types/notice';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';

interface ConfirmDeleteModalProps {
  notice: Notice | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (id: string) => void;
}

export const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({
  notice,
  isOpen,
  onClose,
  onConfirm,
}) => {
  if (!notice) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Notice"
      subtitle="This action removes the notice from the current demonstration session."
    >
      <div className="confirm-delete-body">
        <p>
          Are you sure you want to delete <strong>&ldquo;{notice.title}&rdquo;</strong>?
        </p>
        <div className="modal-form-actions">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              onConfirm(notice.id);
              onClose();
            }}
          >
            Delete Notice
          </Button>
        </div>
      </div>
    </Modal>
  );
};
