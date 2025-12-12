import type { Task } from 'Task/Task';
import { Cache, State } from './Obsidian/Cache';

/**
 * `TaskGlobals` is responsible for handling global state and operations related to
 * tasks within the Obsidian Tasks plugin.
 *
 */
export class TaskGlobals {
    private cache: Cache | undefined;

    public getTasks(): Task[] {
        if (this.cache === undefined) {
            return [] as Task[];
        } else {
            return this.cache.getTasks();
        }
    }

    public getState(): State {
        if (this.cache === undefined) {
            return State.Cold;
        }
        return this.cache.getState();
    }
}
