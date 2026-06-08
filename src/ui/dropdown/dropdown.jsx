const { useState, useRef, useEffect } = React;

function useOutside(ref, onClose) {
    useEffect(() => {
        function h(e) {
            if (ref.current && !ref.current.contains(e.target)) onClose();
        }
        document.addEventListener("mousedown", h);
        return () => document.removeEventListener("mousedown", h);
    }, [onClose]);
}

function Dropdown({ trigger, children, align = "right", width }) {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    useOutside(ref, () => setOpen(false));
    return (
        <div className="dd" ref={ref}>
            <div onClick={() => setOpen((o) => !o)}>{trigger(open)}</div>
            {open && (
                <div
                    className={"dd-menu" + (align === "left" ? " left" : "")}
                    style={width ? { minWidth: width } : null}
                    onClick={(e) => {
                        if (e.target.closest(".dd-close")) setOpen(false);
                    }}
                >
                    {children}
                </div>
            )}
        </div>
    );
}

Object.assign(window, { Dropdown, useOutside });
