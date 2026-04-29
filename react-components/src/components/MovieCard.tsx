// import { Fragment } from "react/jsx-runtime";

// type Props = {
//     title:string;
//     description:string;
// }
// export default function Moviecard({title = "Test", description = "Decri"}:Props){
//     return(
//         <Fragment>
//             <h3>{title}</h3>
//             <p>{description}</p>
//         </Fragment>
//     );
// }

const MovieCard = ({ title = "Test", description = "Decri" }) => (
  <div>
    <h1>{title}</h1>
    <p>{description}</p>
  </div>
);

export default  MovieCard