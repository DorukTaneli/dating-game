import {submitTrait} from "~/server/trait/TraitController";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <form action={submitTrait} className="flex items-center justify-center">
        <input type="text" name="content" placeholder="Enter a trait" className="border border-gray-300 rounded p-2 m-2" />
        <button type="submit" className="bg-slate-600 text-white rounded p-2 m-2">
          Submit
        </button>
      </form>
    </main>
  );
}
