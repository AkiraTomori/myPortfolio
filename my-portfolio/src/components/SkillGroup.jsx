import { skillGroups } from '../data/profile';

/** Technical skills as labelled groups on a ruled grid. */
const SkillGroup = ({ groups = skillGroups, columns = 'md:grid-cols-3' }) => (
  <div className={`grid gap-x-10 border-t border-line sm:grid-cols-2 ${columns}`}>
    {groups.map((group) => (
      <section key={group.title} aria-label={group.title} className="border-b border-line py-6">
        <h3 className="eyebrow m-0">{group.title}</h3>
        <ul className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0">
          {group.items.map((item) => (
            <li key={item} className="tag">
              {item}
            </li>
          ))}
        </ul>
      </section>
    ))}
  </div>
);

export default SkillGroup;
