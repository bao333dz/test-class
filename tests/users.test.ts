import { describe, expect, it } from "vitest";
import { User ,createUser, addSkill, findUserByEmail} from "../src/users";

describe("check if createUser operate well or not", () => {

  it("correctly return everything when everything is inputed", () => {
    const user1: User = createUser({
      name: "Bao",
      email: "bao@gmail.com",
      address: {
        city : "folk valley",
        country: "sonshine"
      },
      skills: ["python"],
      avatar: "tuffnga.png"
    });

    expect(user1).toEqual({
      id: expect.any(Number),
      name: "Bao",
      email: "bao@gmail.com",
      address: {
        city : "folk valley",
        country: "sonshine"
      },
      skills: ["python"],
      avatar: "tuffnga.png"
    });
  });

  it("automatically fill in when the user didn't input everything", () => {
    const user2: User = createUser({
      name: "Bao",
      email: "bao@gmail.com"
    });

    expect(user2.address.city).toBeNull()
    expect(user2.address.country).toBeNull()
    expect(user2.avatar).toBeNull()
    expect(user2.skills).toEqual([])
  });
  });

describe('check if add skill work', () => {
  it("correctly add the skill", () => {
    const user1: User = createUser({
      name: "Bao",
      email: "bao@gmail.com",
      skills: ["python"]
    });
    const updatedUser = addSkill(user1, "typescript");

    expect(updatedUser.skills).toEqual(["python", "typescript"]);
  });
});

describe('find the user by mail', () => {
  it("check if it can find the right user", () => {
    const user1: User = createUser({
      name: "Bao",
      email: "bao@gmail.com"
    });
    
    const foundMail = findUserByEmail([user1], "bao@gmail.com");

   expect(foundMail).toEqual(user1);
  });
});
