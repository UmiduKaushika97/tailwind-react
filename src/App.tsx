

function App() {
  

  return (
    // <div>
    // <div className="bg-blue-200 p-5">
    // <p className="text-xl font-bold text-center text-rose-600">Hello World</p>
    // </div> 
    // </div>

//flex box 
    // <div className="bg-blue-200 mb-10">
    //   <p className="text-xl font-semibold text-center text-green-500">
    //     Hello World
    //   </p>
    // </div>

//     <div className="flex items-center justify-between h-12 bg-slate-900 text-white px-4">
//       <div className="font-bold">Logo</div>

//  {/* Here you can also add flex flex-row, flex-col like that */}
//       <div className="flex gap-2">
//         <span>Home</span>
//         <span>About</span>
//         <span>Contact</span>
//       </div>
//     </div>


<div>
<div className="flex items-center justify-between h-12 bg-slate-900 text-white px-4">
      <div className="font-bold">Logo</div>

 {/* Here you can also add flex flex-row, flex-col like that */}
      <div className="flex gap-2">
        <span>Home</span>
        <span>About</span>
        <span>Contact</span>
      </div>
    </div>

<div className="grid grid-cols-2">
    <div className="bg-slate-600 p-4">Feature One</div>
    <div>Feature Two</div>
    <div>Feature Three</div>
    <div>Feature Four</div>
    <div>Feature Five</div>
    <div>Feature Six</div>
</div>
    </div>
  )
}

export default App
