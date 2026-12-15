'use client';

import { useEffect } from 'react';

const SELECTOR = 'details[data-picker][open]';

/**
 * Cierra los selectores de sucursal (<details data-picker>) al hacer clic
 * fuera, al elegir una opción o al pulsar Escape. Se monta una sola vez en el
 * layout; el selector en sí sigue siendo HTML sin JavaScript.
 */
export default function PickerDismiss(): null {
    useEffect(() => {
        const onClick = (event: MouseEvent): void => {
            const target = event.target as Element | null;
            document.querySelectorAll<HTMLDetailsElement>(SELECTOR).forEach((details) => {
                const inside = target !== null && details.contains(target);
                const choseOption = inside && target.closest('a') !== null;
                if (!inside || choseOption) details.open = false;
            });
        };

        const onKeyDown = (event: KeyboardEvent): void => {
            if (event.key !== 'Escape') return;
            document.querySelectorAll<HTMLDetailsElement>(SELECTOR).forEach((details) => {
                const hadFocus = details.contains(document.activeElement);
                details.open = false;
                if (hadFocus) details.querySelector('summary')?.focus();
            });
        };

        document.addEventListener('click', onClick);
        document.addEventListener('keydown', onKeyDown);
        return () => {
            document.removeEventListener('click', onClick);
            document.removeEventListener('keydown', onKeyDown);
        };
    }, []);

    return null;
}
