
import { useActionState } from 'react';
import { handlePost } from './actions';
import './App.css';

export default function App() {
  const [state, submitAction, isPending] = useActionState(handlePost, {
    postId: 0,
  });

  return (
    <div className="px-4">
      <form action={submitAction}>
        <div className="flex gap-4 p-4 items-center">
          <label htmlFor="postId">Enter post id</label>
          <input
            type="number"
            name="postId"
            id="postId"
            className="bg-red-100 ml-4 px-4 py-2 rounded-sm"
            placeholder="Example - 1"
          />
          <button
            className={` text-white px-6 py-2 rounded-sm cursor-pointer ${isPending ? 'bg-gray-600' : 'bg-black'
              }`}
            disabled={isPending}
          >
            Submit
          </button>
        </div>
      </form>

      {state?.postId ? (
        <div>
          <p className="mt-2 text-sm">Post Id: {state.postId}</p>
          {state?.title ? <p className="mt-2 text-sm">Title: {state.title}</p>: <p className='mt-4 text-red-400 italic'>Opps! Post doesn't exist</p>}
          {state?.body ? <p className="mt-2 text-sm">content: {state.body}</p>: null}
        </div>
      ) : null}
    </div>
  );
}
