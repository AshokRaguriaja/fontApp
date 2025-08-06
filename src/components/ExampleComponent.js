import { faCoffee, faPerson, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

const ExampleComponent = () => {
  return (
    <div>
      <h2>
        Enjoy a Coffee! <FontAwesomeIcon icon={faCoffee} />
      </h2>
      <p>
        User Icon:
        <FontAwesomeIcon icon={faPerson} color="blue" />{" "}
      </p>
      <button>
        <FontAwesomeIcon icon={faTrash} color="red" />
        Delete
      </button>
    </div>
  );
};

export default ExampleComponent;
