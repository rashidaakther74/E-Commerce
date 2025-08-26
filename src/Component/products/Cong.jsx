import React from 'react'

const Cong = () => {
  return (
    <div>
        {/* Open the modal using document.getElementById('ID').showModal() method */}
  <dialog id="my_modal_2" className="modal">
  <div className="modal-box bg-green-200 text-center">
    <h3 className="font-bold text-lg text-pink-600">Congratulations!</h3>
    <p className="py-4 text-red-800">
      “Your order has been placed successfully. Thank you for shopping with us!”
    </p>
    <div className="modal-action justify-center">
      <form method="dialog">
        <button className="btn bg-green-500 px-8">Close</button>
      </form>
    </div>
  </div>
</dialog>

    </div>
  )
}

export default Cong