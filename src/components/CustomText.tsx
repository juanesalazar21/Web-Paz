interface TypingTextProps {
  title: string;
  textStyles?: string;
}

/**
 * Texto de título en línea. Antes animaba letra por letra (efecto "tecleo");
 * ahora es estático para que se lea de inmediato y pueda ir dentro de un h2/h3.
 */
const TypingText: React.FC<TypingTextProps> = ({ title, textStyles = "" }) => (
  <span className={`font-poppins ${textStyles}`}>{title.replace(/^\|\s*/, "")}</span>
);

export default TypingText;
