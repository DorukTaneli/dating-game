'use client'

import {pickTrait, submitTrait} from "~/server/trait/TraitController";

export default function Page({params}: { params: { gameId: number } }) {
    async function onPickTraitClick() {
        document.getElementById('pickedTrait')!.innerText = await pickTrait(params.gameId);
    }

    return (
        <main className="flex flex-col min-h-screen items-center justify-center gap-12">
            <div>Game: {params.gameId}</div>
            <form action={submitTrait} className="flex items-center justify-center">
                <input type="hidden" name="gameId" value={params.gameId}/>
                <input type="text" name="content" placeholder="Enter a trait"
                       className="border border-gray-300 rounded p-2 m-2"/>
                <button type="submit" className="bg-slate-600 text-white rounded p-2 m-2">
                    Submit
                </button>
            </form>
            <button onClick={onPickTraitClick} className="bg-slate-600 text-white rounded p-2 m-2"> Pick Trait</button>
            <p id="pickedTrait"></p>
        </main>
    );
}
