import './Button.css';


interface Props {
text: string;
onClick?: () => void;
disabled?: boolean;
}


export default function Button({ text, onClick, disabled }: Props) {
return (
<button className="btn" disabled={disabled} onClick={onClick}>
{text}
</button>
);
}