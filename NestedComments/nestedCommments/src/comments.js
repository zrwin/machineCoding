import uuid4 from "uuid4";

export const posts = [
    {
      id: uuid4(),
      postData: "Post 01",
      comments: [
        {
          id: uuid4(),
          commentData: "Comment 01",
          comments: [
            {
              id: uuid4(),
              commentData: "Reply 01",
              comments: [],
            },
            {
                id: uuid4(),
                commentData: "Reply 02",
                comments: [
                    {
                        id: uuid4(),
                        commentData: "Reply 02 1",
                        comments: []
                    }
                ]
            }
          ],
        },
        {
          id: uuid4(),
          commentData: "Comment 02",
          comments: [],
        },
      ],
    },
    {
      id: uuid4(),
      postData: "Post 02",
      comments: [
        {
          id: uuid4(),
          commentData: "Comment 01",
          comments: [],
        },
        {
          id: uuid4(),
          commentData: "Comment 02",
          comments: [],
        },
      ],
    },
  ];