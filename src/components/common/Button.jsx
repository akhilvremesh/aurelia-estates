import { Link } from "react-router-dom";

function Button({
  to,
  children,
  className = "",
}) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition ${className}`}
    >
      {children}
    </Link>
  );
}

export default Button;