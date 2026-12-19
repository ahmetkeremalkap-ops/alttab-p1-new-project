// İptal butonu: kayıt geri alınamaz şekilde silindiği için önce onay ister.
"use client";

export function CancelButton({ fullName }: { fullName: string }) {
  return (
    <button
      className="button button--danger"
      aria-label={`${fullName} kaydını iptal et`}
      onClick={(event) => {
        const message = `${fullName} kaydı iptal edilsin mi? Bu işlem geri alınamaz.`;
        if (!window.confirm(message)) event.preventDefault();
      }}
    >
      İptal et
    </button>
  );
}
