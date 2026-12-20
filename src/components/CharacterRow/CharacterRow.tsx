import type { Character } from '../../api/characters';
import styles from './CharacterRow.module.css';

type CharacterRowProps = {
  character: Character;
  selected: boolean;
};

export default function CharacterRow({ character, selected }: CharacterRowProps) {
  return (
    <li className={styles.characterRow} aria-current={selected ? 'true' : undefined}>
      <img className={styles.characterRowAvatar} alt="" src={character.image} />
      <span>{character.name}</span>
    </li>
  );
}
