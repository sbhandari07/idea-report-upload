import _ from "lodash";
export default {
  data() {
    return {
      formParams: formParamsHelper().defaultValue(),
      deleteParams: deleteFormHelper().defaultValue()
    };
  },
  methods: {
    // this should be overriden in source compoment
    // which should return model object
    newModelItemCreator() { },

    // Show new item form
    // Example: Bind to create new item button
    showNewItemForm() {
      this.formParams = formParamsHelper().getForNew(
        this.newModelItemCreator()
      );
    },

    // Show edit item form
    // Example: Bind to edit item button
    showEditItemForm(itemIndex) {
      this.formParams = formParamsHelper().getForEdit(
        itemIndex,
        this.collModel
      );
    },

    // Performs saving of new/edited item
    // Example: Bind to save button on new/edit form
    saveForm() {
     

      if (this.saveFormHandler) {
        // call save form handler on component
        // the component should call `resetFormParams`
        // to reset
        this.saveFormHandler();
      } else {
        // default behaviour if handler is not present
        // commit (update model) and reset form
        this.updateModelAndReset();
      }
    },

    // update model and reset form
    updateModelAndReset() {
      
     

      if (this.formParams.modelItem.name) {
        this.updateModel();

        // reset form
        this.resetFormParams();
      }
    },

    updateModel() {

      // If form was a new item form
      // add new item to collection
      if (this.formParams.mode === "NEW") {

        if (!_.find(this.collModel, { uuid: this.formParams.modelItem.uuid })) {
          // add to collection
          this.collModel.push(this.formParams.modelItem);
        }
        else {
          this.$set(this.collModel, this.formParams.editItemIndex, this.formParams.modelItem);
        }

      }

      // If form was a edit mode
      // update item in collection
      if (this.formParams.mode === "EDIT") {

        this.$set(this.collModel, this.formParams.editItemIndex, this.formParams.modelItem);
      }
    },

    // reset form params
    resetFormParams() {
      this.formParams = formParamsHelper().defaultValue();
    },

    // cancel new/edit item saving
    // Example: Bind this to `Cancel` button
    cancelSaveHandler() {
      this.formParams = formParamsHelper().defaultValue();
    },

    // make selection for item to be deleted
    // itemIndex: delete item index
    // Example: Show a confirmation dialog
    deleteConfirmationHandler(itemIndex) {
      this.deleteParams = deleteFormHelper().getForPromptConfirmation(
        itemIndex,
        this.collModel
      );
    },  

    // perform delete / remove item from collection
    // Example: Bind to `Delete` confirmation button
    deleteHandler() {
      // call `deleteFormHandler` if available
      // expected to be implemented on component
      if (this.deleteFormHandler) {
        this.deleteFormHandler();
      } else {
        // remove from collection
        this.collModel.splice([this.deleteParams.sourceDeleteItemIndex], 1);

        // reset delete selection
        this.deleteParams = deleteFormHelper().defaultValue();
      }
    },

    // reset delete selection / clear out selection
    // Example: Bind to button `Cancel` on a delete confirmation
    // screen.
    deleteReset() {
      this.deleteParams = deleteFormHelper().defaultValue();
    }
  },

  computed: {
    // flag to ensure if saving should be allowed
    // Example: Validate input
    allowSave() {
      return this.formValidationResult.isValid;
    }
  }
};

// add/edit form helper
function formParamsHelper() {
  return {
    defaultValue,
    getForNew,
    getForEdit
  };

  // default / initial value
  // this can be called to reset
  function defaultValue() {
    return {
      showForm: false,
      mode: void 0,
      modelItem: void 0,
      editItemIndex: void 0
    };
  }

  // for new item
  function getForNew(model) {

    return _.extend(defaultValue(), {
      showForm: true,
      mode: "NEW",
      modelItem: model
    });
  }

  // for editing item
  function getForEdit(editItemIndex, collModel) {
    return _.extend(defaultValue(), {
      showForm: true,
      mode: "EDIT",
      editItemIndex: editItemIndex,
      modelItem: _.merge({}, collModel[editItemIndex])
    });
  }
}

// delete form helper
function deleteFormHelper() {
  return {
    defaultValue,
    getForPromptConfirmation
  };

  function defaultValue() {
    return {
      show: false,
      sourceDeleteItemIndex: void 0,
      sourceDeleteItem: void 0
    };
  }

  function getForPromptConfirmation(deleteItemIndex, collModel) {

    var deleteItem = collModel[deleteItemIndex];
    return {
      show: true,
      sourceDeleteItemIndex: deleteItemIndex,
      sourceDeleteItem: deleteItem
    };
  }
}
