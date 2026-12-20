import type { Character } from '../../api/characters';
import styles from './CharacterDetails.module.css';

type CharacterDetailsProps = {
  variant: 'details' | 'loading';
  character: Character;
};

export function CharacterDetails({ variant, character }: CharacterDetailsProps) {
  const loading = variant === 'loading';

  return (
    <section className={styles.characterDetails} aria-labelledby="details-title">
      <div className={styles.characterDetailsToolbar}>
        {loading && (
          <h1 className={styles.characterDetailsLoadingTitle} id="details-title">
            Загрузка карточки…
          </h1>
        )}
        <button className={styles.characterDetailsClose} type="button" disabled>
          Закрыть
        </button>
      </div>

      {loading ? (
        <div className={styles.characterDetailsSkeleton} aria-hidden="true">
          <span className={styles.characterDetailsSkeletonAvatar} />
          <div className={styles.characterDetailsSkeletonText}>
            <span />
            <span />
            <span />
          </div>
        </div>
      ) : (
        <>
          <img
            className={styles.characterDetailsAvatar}
            aria-hidden="true"
            alt=""
            src={character.image}
          />
          <div className={styles.characterDetailsInfo}>
            <h2 id="details-title">{character.name}</h2>
            <p>Вид — {character.species}</p>
            <p className={styles.characterDetailsStatus}>Статус — {character.status}</p>
          </div>
        </>
      )}
    </section>
  );
}
