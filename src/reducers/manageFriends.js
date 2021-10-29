export function manageFriends(state, action){


    // state = {
    //     friends: []
    // }


    // action = {
    //     type: "ADD_FRIEND",
    //     friend: {
    //       name: "Chrome Boi",
    //       hometown: "NYC",
    //       id: 1,
    //     },
    //   };

      switch(action.type){
          case "ADD_FRIEND":
              return {...state, friends: state.friends.concat(action.friend)}
              case "REMOVE_FRIEND":
                  let removeFriend = state.friends.findIndex(friend => friend.id === action.id)
                  let newFriends = [...state.friends.slice(0, removeFriend), ...state.friends.slice(removeFriend + 1) ]
                  console.log(state.friends, removeFriend)
                  return {...state, friends: newFriends}
              default:
                  return state
                  
      }

     
}
