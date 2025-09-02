import Navbar from "./shared/Navbar"


const Contact = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mt-12">
  <h2 className="text-3xl font-bold text-blue-800"><span className='text-red-700 font-semibold'>"We Are Here</span> For YOU"</h2>
      </div>
      <div className="flex w-full gap-10 mb-10 px-12 py-8 mt-7 items-center justify-center ml-10">
<form className="border bg-blue-900 text-gray-300 px-8 py-6 w-[50%]">
<div className="flex flex-col gap-4">
<input type="text"placeholder="Whats your Name?"
className="text-[12px] font-bold border bg-neutral-500 px-2 py-1"/>
<input type="text"placeholder="Your email"
className="text-[12px] font-bold border bg-neutral-500 px-2 py-1"/><textarea
className="text-[12px] font-bold border bg-neutral-500 px-2 py-2 h-30">
Message</textarea></div>
<button className="bg-white text-black rounded-sm px-4 text-[12px] font-semibold py-1 mt-4">
Send Message
</button>
</form>


<div className="mb-10 mt-2">
<h1 className="text-[14px] text-red-500 font-bold">Have any query?</h1>
<h1 className="text-[36px] px-2 text-pink-600 font-semibold">CONTACT US</h1>
<p className="text-[11px] text-red-500 font-bold">
"Feel free to reach out anytime — we’re here to <br />
help with your questions, feedback, or support needs."
</p>
</div>
</div>
      </div>
  )
}

export default Contact