import { KeyboardEvent, useState } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const sortedData = [...props.initialData].sort((a, b) =>
        props.sorting === 'ASC' ? a.id - b.id : b.id - a.id,
    );

    return (
        <div>
            {sortedData.map((item) => (
                <EditableItem key={item.id} initialName={item.name} />
            ))}
        </div>
    );
}

function EditableItem(props: { initialName: string }) {
    const [name, setName] = useState(props.initialName);
    const [draft, setDraft] = useState(props.initialName);
    const [isEditing, setIsEditing] = useState(false);

    function startEditing() {
        setDraft(name);
        setIsEditing(true);
    }

    function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
        if (event.key === 'Enter') {
            setName(draft);
            setIsEditing(false);
        } else if (event.key === 'Escape') {
            setIsEditing(false);
        }
    }

    if (isEditing) {
        return (
            <div key="edit">
                <input
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    onKeyDown={handleKeyDown}
                    autoFocus
                />
            </div>
        );
    }

    return (
        <div key="view" onClick={startEditing}>
            {name}
        </div>
    );
}
