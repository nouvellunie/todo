import { Note } from "@/interfaces";
import { useTranslation } from "react-i18next";

interface DeleteModalProps {
  note: Note;
  confirm: () => void;
  close: () => void;
}

const DeleteModal = ({ note, confirm, close }: DeleteModalProps) => {
  const { t } = useTranslation();

  return (
    <div className="modal" onClick={close}>
      <div className="modal__block delete" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal__title">{t("confirmDelete")}</h2>
        <p className="modal__text">{note.title}</p>

        <div className="modal__btns">
          <button className="modal__btn red" onClick={confirm}>
            {t("del")}
          </button>
          <button className="modal__btn black" onClick={close}>
            {t("cancel")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;