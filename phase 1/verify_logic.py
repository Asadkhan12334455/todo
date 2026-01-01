import sys
import os
# Add src to path to allow imports
sys.path.append(os.path.join(os.getcwd(), 'src'))

from src.todo.storage import TodoStorage, TaskNotFoundError
from src.todo.models import TodoItem

def assert_eq(actual, expected, msg=""):
    if actual != expected:
        print(f"FAIL: {msg} - Expected {expected}, got {actual}")
        sys.exit(1)
    else:
        print(f"PASS: {msg}")

def test_storage():
    print("Testing Storage...")
    storage = TodoStorage()

    # 1. Test Add
    t1 = storage.add_task("Buy Milk")
    assert_eq(t1.id, 1, "First ID should be 1")
    assert_eq(t1.title, "Buy Milk", "Title matches")
    assert_eq(t1.status, "pending", "Default status pending")

    # 2. Test Get
    t1_get = storage.get_task(1)
    assert_eq(t1_get, t1, "Get returns correct object")

    # 3. Test List
    t2 = storage.add_task("Walk Dog")
    all_tasks = storage.list_tasks()
    assert_eq(len(all_tasks), 2, "List returns all tasks")

    # 4. Test Update
    t1_updated = storage.update_task(1, "Buy Almond Milk")
    assert_eq(t1_updated.title, "Buy Almond Milk", "Update changes title")
    assert_eq(storage.get_task(1).title, "Buy Almond Milk", "Storage reflects update")

    # 5. Test Complete
    t2_completed = storage.complete_task(2)
    assert_eq(t2_completed.status, "completed", "Status changed to completed")

    # 6. Test Delete
    storage.delete_task(1)
    try:
        storage.get_task(1)
        print("FAIL: get_task(1) should raise TaskNotFoundError after delete")
        sys.exit(1)
    except TaskNotFoundError:
        print("PASS: get_task(1) raised TaskNotFoundError as expected")
    
    assert_eq(len(storage.list_tasks()), 1, "Count reduced after delete")

    # 7. Test Edge Cases
    try:
        storage.update_task(999, "Ghost")
        print("FAIL: update 999 should raise error")
    except TaskNotFoundError:
        print("PASS: update 999 raised error")

    print("Storage Tests Passed!")

if __name__ == "__main__":
    test_storage()
