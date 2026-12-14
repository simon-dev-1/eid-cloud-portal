import { useCallback, useState } from 'react';

import { useForm, useWatch } from 'react-hook-form';

import { UploadIcon } from './icons';
import { useFileUpload } from '../hooks/useFileUpload';
import styles from './UploadForm.module.css';

import type { DragEvent } from 'react';

interface UploadFormValues {
  file: FileList;
}

interface UploadFormProps {
  onUploaded: () => void;
}

export const UploadForm = ({ onUploaded }: UploadFormProps) => {
  const { isUploading, error, handlers } = useFileUpload();
  const [isDragging, setIsDragging] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    control,
    formState: { errors },
  } = useForm<UploadFormValues>();

  const selected = useWatch({ control, name: 'file' });

  const onSubmit = useCallback(
    async (values: UploadFormValues) => {
      const file = values.file?.[0];
      if (!file) return;

      const uploaded = await handlers.upload(file);
      if (uploaded) {
        reset();
        onUploaded();
      }
    },
    [handlers, onUploaded, reset],
  );

  const submit = handleSubmit(onSubmit);

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(false);

    if (event.dataTransfer.files.length === 0) {
      return;
    }

    setValue('file', event.dataTransfer.files, { shouldValidate: true });
    void submit();
  };

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <label
        className={isDragging ? `${styles.dropzone} ${styles.dragging}` : styles.dropzone}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <UploadIcon size={26} className={styles.dropIcon} />
        <span className={styles.dropTitle}>
          {selected?.[0] ? selected[0].name : 'Drop a file here'}
        </span>
        <span className={styles.dropHint}>or click to browse — up to 10 MB</span>
        <input
          type="file"
          aria-label="Choose a file"
          className={styles.input}
          {...register('file', { required: 'Please choose a file' })}
        />
      </label>
      {errors.file && <p className={styles.error}>{errors.file.message}</p>}
      {error && <p className={styles.error}>{error}</p>}
      <button type="submit" className={styles.submit} disabled={isUploading}>
        {isUploading ? 'Uploading…' : 'Upload'}
      </button>
    </form>
  );
};
