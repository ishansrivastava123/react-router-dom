import { Link, useLocation } from "react-router-dom"

const Breadcrumbs = () => {
  const location = useLocation();

  const createBreadcrumbs = () => {
    const paths = location.pathname.split("/").filter((q) => q.length);
    let link = '';
    
    const mappedPath = paths.map((path, index) => {
      link += path + '/';
      return (
        <>
          <Link to={link}>
            {path}
          </Link>
          
          {(index < paths.length - 1) ? " > " : null}
        </>
      )
    })

    return mappedPath;
  }

  return (
    <>
      <div>Breadcrumbs:</div>
      <p>{createBreadcrumbs()}</p>
    </>
  )
}

export default Breadcrumbs