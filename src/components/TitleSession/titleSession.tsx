import './titleSession.css';

interface Props {
  title: string;
}

export default function TitleSession(props: Props) {
  const { title } = props;

  return <p className="title-session">{title}</p>;
}
