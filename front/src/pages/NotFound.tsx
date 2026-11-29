import Transition from "../components/Transition";

function NotFound() {
  return (
    <main className="relative h-screen overflow-hidden bg-indigo-900">
      <img
        src="https://external-preview.redd.it/4MddL-315mp40uH18BgGL2-5b6NIPHcDMBSWuN11ynM.jpg?width=960&crop=smart&auto=webp&s=b98d54a43b3dac555df398588a2c791e0f3076d9"
        alt=""
        className="absolute h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black opacity-25" />
      <Transition className="relative z-10 container mx-auto flex items-center px-6 py-32 md:px-12 xl:py-40">
        <div className="relative z-10 flex w-full flex-col items-center font-mono">
          <h1 className="mt-4 text-center text-5xl font-extrabold leading-tight text-white">
            You are all alone here
          </h1>
          <p className="my-44 animate-bounce text-8xl font-extrabold text-white">
            404
          </p>
        </div>
      </Transition>
    </main>
  );
}

export default NotFound;
