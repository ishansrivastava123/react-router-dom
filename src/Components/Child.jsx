import history from "../Routes/history"

const Child = () => {
  return (
    <div
      onClick={() => {
        console.log('Redirected!');
        history.go(-1);
      }}
    >
      Child
    </div>
  )
}

export default Child