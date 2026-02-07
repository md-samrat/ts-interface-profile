interface Profile {
  name: string;
  followers: number;
  following: number;
  posts: string[];
}

const user: Profile = {
  name: "Mr Fox",
  followers: 5000,
  following: 0,
  posts: ["about cyber security", "about firewale", "about bugs"],
};
console.log(user);
interface UpdateProfile extends Profile {
  username: string;
  isMonetized: boolean;
  isVerifed: boolean;
}

const newUser: UpdateProfile = {
  name: "Mr Fox",
  username:'@mr.fox0.3',
  isMonetized:false,
  isVerifed:true,
  followers: 5000,
  following: 0,
  posts: ["about cyber security", "about firewale", "about bugs"],
};
console.log(newUser)