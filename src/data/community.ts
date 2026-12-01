export interface CommunityMember {
  id: string;
  name: string;
  initials: string;
  avatarUrl?: string;
}

export interface Collaborator extends CommunityMember {
  role: string;
}

export const collaborators: Collaborator[] = [
  {
    id: "diogo",
    name: "Diogo",
    role: "Redacción",
    initials: "D",
    avatarUrl:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjqfXrfx5kLjXbb_ChgTXyHcVTKSDADPI73wXE00NvD2TxBu9Y2tIKOPbBgVErmNW7gdfDnlqOWwsl8D44Sr5e8y-G9LjXsOKGdkyFELqWG_a-zHTUOibI7mKUcqNDj3lB0Q9AIEEMivBhJeMAODjkgNzjlELpiNJqDhUxibl3jtZsJvG4/s256/Gemini_Generated_Image_pezl4opezl4opezl%20%282%29.png",
  },
  {
    id: "mark",
    name: "Mark",
    role: "Redacción",
    initials: "M",
    avatarUrl:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhdpr5B_0NfLfw0oqEiPmlxifJ5WVTe1INJAWKl0jwP6Oex0VLTX1jSw41Oq6EeozJiBN5ZWu86xC0w_1sQb0lNEak2PEUb2aThExme7S2Kzl5aaDarTR5BQywsObVNragRYR_Sbo4YCunD56W1gUJLS5OfYUlmo6JMHfb_MxNOcPznFQ/s256/Captura%20de%20pantalla%202026-10-23%20080517.png",
  },
  {
    id: "anibal",
    name: "Aníbal",
    role: "Desarrollo",
    initials: "A",
    avatarUrl:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi_TfD9HajDKf613fNt4teSf5oiafENnio3H93fsCHglp7bV8WyXGypSLxkMgfO9LNh6a2WJ-YCxj8k7YeFhKhsKz_beoZWBjq80caOJAMjZEaDWeHNdU9yg7bR9_GtyDgbIPcoZ9FCdckbogeCgXsFDowSZGUzbQ0Vs2R_NLIpdMTzOfg/s256/anibalcoder.png",
  },
];

interface FollowerSeed {
  id: string;
  name: string;
  avatarUrl?: string;
}

/**
 * Los 13 seguidores que Blogger devuelve en el orden público del widget.
 */
const followerSeeds: FollowerSeed[] = [
  {
    id: "04990691003309012062",
    name: "MARCO PIERO CARDENAS VERA",
    avatarUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocIzr6KFNwhm09NFEe3_SB4GtU7Q0UzRUzQMlxarqfjezvbrdQ=s120-c",
  },
  {
    id: "18198281544371100354",
    name: "Silmara Franco",
    avatarUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjXkrc7cG6WXa5t9wl_LEw6WYDIkxCls_skmdNVhj9b_-fB038U=s120-c",
  },
  {
    id: "07374592606178165013",
    name: "Cristian atocza cuenca",
    avatarUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocJLpqS96302X_BTnBQr0Aec1bXD2S9JghXX6LsVxBoIthap6A=s120-c",
  },
  {
    id: "07671761603784629379",
    name: "Joshua Æ",
    avatarUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjXp0DQi2OdqGB5obu3NzDrdtTW7HUMB4-7uIwHZ6IpVFcp4JWXV=s120-c",
  },
  {
    id: "06055171787427010879",
    name: "Luiggi Zapatabarrueto",
    avatarUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocIxA15SREgRTKmFSyQJIpKNQhHKG86sr5wEO1_8GLT_d66bfQ=s120-c",
  },
  {
    id: "06416922490183715089",
    name: "Diogo Castillo",
    avatarUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjX6GCE3g4OQ10D2xxgr_Yz_Zh4rT-tE4q3MHxlgpf1z5ScItNB20A=s120-c",
  },
  {
    id: "11966881450846260035",
    name: "Paul Zapata",
    avatarUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjVAP_QkleQdyv90l2fV3qHr2aBosQFl2hL0QUo6xffmxWvwg4c2=s120-c",
  },
  {
    id: "13241256570966676973",
    name: "Elvis Cayllahua",
    avatarUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjXeKnyykKHkIaW38Rir8pvRnw7AtUcjw3eZBtvw-b4LhHbtiwZD=s120-c",
  },
  {
    id: "06607969324951808661",
    name: "Arnold Roas",
    avatarUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocIETCr4gb0Rl76MN799srz1AxLSIgd_TEo70znXiVJS83cfjg=s120-c",
  },
  {
    id: "16045916965789671561",
    name: "Florencia Quispe Enciso",
    avatarUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjU6QnFXVgqYCOf3KwRgggUJ0VvwdjOwY4-N_IXNaSeNhmGzR64=s120-c",
  },
  {
    id: "07005329847065280830",
    name: "Marco Gutiérrez",
    avatarUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocJ8o1Y2tWhLjoHAL4fD_K8H6KBJtyqahcliPcfAJDWbVlqDSA=s120-c",
  },
  {
    id: "04237517969525701721",
    name: "Katheryne Jh",
    avatarUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocIBRAPuv0f3Mm0BoLL6b5L_O5Y9SBT4ZmxWmSHS6HRQHy74Iw=s120-c",
  },
  {
    id: "10309185079582246655",
    name: "Aníbal Quispe Enciso",
    avatarUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjUEvHYfJzdpgVS60KWk8dUfpaxYpowQ3TgxGzye_ZnrvexKof2H=s120-c",
  },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) {
    return "?";
  }

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0].charAt(0)}${parts.at(-1)?.charAt(0) ?? ""}`.toUpperCase();
}

export const followers: CommunityMember[] = followerSeeds.map((follower) => ({
  ...follower,
  initials: getInitials(follower.name),
}));

export interface Blog {
  id: string;
  title: string;
  url: string;
  feedUrl: string;
  followUrl: string /** Flujo oficial de Blogger para seguir el blog. */;
  followers: number;
  followersUpdatedAt: string;
}

export const blog: Blog = {
  id: "652949645914073011",
  title: "Bitácora Digital",
  url: "https://bitacoradigitalzegel.blogspot.com/",
  feedUrl:
    "https://bitacoradigitalzegel.blogspot.com/feeds/posts/default?alt=json",
  followUrl: "https://www.blogger.com/follow.g?blogID=652949645914073011",
  followers: followers.length,
  followersUpdatedAt: "2026-11-23T12:00:00-05:00",
};
