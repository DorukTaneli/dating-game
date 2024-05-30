'use client'

import {pickTrait, submitTrait} from "~/server/trait/TraitController";

export default function HomePage() {
  async function onPickTraitClick() {
      document.getElementById('pickedTrait')!.innerText = await pickTrait();
  }

  return (
    <main className="flex flex-col min-h-screen items-center justify-center gap-12">
      <form action={submitTrait} className="flex items-center justify-center">
        <input type="text" name="content" placeholder="Enter a trait" className="border border-gray-300 rounded p-2 m-2" />
        <button type="submit" className="bg-slate-600 text-white rounded p-2 m-2">
          Submit
        </button>
      </form>
      <button onClick={onPickTraitClick} className="bg-slate-600 text-white rounded p-2 m-2"> Pick Trait </button>
      <p id="pickedTrait">  </p>
    </main>
  );
}
