<template>
  <div>
    <b-overlay :show="show" no-wrap> </b-overlay>

    <b-col cols="12">
      <b-row>
        <b-col>
          <h4 style="margin-top: 0px; margin-left: 0px">Monthly Reports</h4>
        </b-col>
      </b-row>
      <hr />

      <b-row>
        <b-col cols="3">
          <b-form-group
            label="Report Type"
            label-cols-sm="3"
            label-align-sm="right"
            label-size="sm"
            class="mb-0"
          >
            <select
              v-model="report_type"
              class="form-control"
              v-on:change="changeReportType($event)"
              style="width: 200px !important"
            >
              <option selected value="Direct Reporting">
                Direct Reporting
              </option>
              <option value="All QEERI Staff">All QEERI Staff</option>
            </select>
          </b-form-group>
        </b-col>
        <b-col cols="3">
          <b-form-group
            label="Select Month/Year"
            label-cols-sm="3"
            label-align-sm="right"
            label-size="sm"
            class="mb-0"
          >
            <datepicker
              class="form-control"
              :config="monthSelect"
              v-model="filter"
              @on-close="filterData"
            ></datepicker>
          </b-form-group>
        </b-col>
        <b-col cols="3">
          <b-form-group
            label="Center"
            label-cols-sm="3"
            label-align-sm="right"
            label-size="sm"
            class="mb-0"
          >
            <select
              v-model="center"
              class="form-control"
              v-on:change="changeCenter($event)"
              style="width: 200px !important"
            >
              <option selected value="All">All</option>
              <option value="Core Laboratories">Core Laboratories</option>
              <option value="Corrosion">Corrosion</option>

              <option value="Environment and Sustainability">
                Environment and Sustainability
              </option>
              <option value="ED Office">ED Office</option>
              <option value="Earth Science">Earth Science</option>
              <option value="Energy">Energy</option>
              <option value="NEHO">NEHO</option>
              <option value="Operations">Operations</option>
              <option value="Water">Water</option>
              <option value="Safety">Safety</option>
              <option value="Economics and Policy">Economics and Policy</option>
            </select>
          </b-form-group>
        </b-col>
        <b-col cols="3">
          <button
            class="btn btn-secondary ml-2"
            @click="loadData()"
            title="Refresh"
          >
            <span class="oi oi-reload"></span> Refresh
          </button>
          <button
            class="btn btn-secondary ml-2"
            @click="downloadData()"
            title="Download all monthly reports"
          >
            <span class="oi oi-data-transfer-download"></span> Download All
          </button>
        </b-col>
      </b-row>

      <br />
      <p>
        <b-button size="sm" @click="selectAllRows">Select all</b-button>
        <b-button size="sm" style="margin-left: 5px" @click="clearSelected"
          >Clear selected</b-button
        >
        <b-button
          size="sm"
          style="margin-left: 5px"
          @click="downloadSelected"
          title="Download selected monthly reports"
        >
          <span class="oi oi-data-transfer-download"></span> Download
          selected</b-button
        >
      </p>

      <b-table
        striped
        hover
        bordered
        head-variant="dark"
        :items="collModel"
        :fields="fields"
        :busy="isItemsLoaded"
        select-mode="multi"
        selectable
        @row-selected="onRowSelected"
        ref="selectableTable"
      >
        <template #cell(selected)="{ rowSelected }">
          <template v-if="rowSelected">
            <span aria-hidden="true">&check;</span>
            <span class="sr-only">Selected</span>
          </template>
          <template v-else>
            <span aria-hidden="true">&nbsp;</span>
            <span class="sr-only">Not selected</span>
          </template>
        </template>
        <template v-slot:cell(Create)="row">
          <span>{{ row.item.Created | formatDate }}</span>
        </template>
        <template v-slot:cell(status_check)="row">
          <h5>
            <b-badge v-if="!row.item.is_submitted" variant="danger"
              ><span class="oi oi-warning"></span> Submission Pending</b-badge
            >
          </h5>
          <h5>
            <b-badge v-if="row.item.is_submitted" variant="success"
              ><span class="oi oi-circle-check"></span> Report
              Submitted</b-badge
            >
          </h5>
        </template>
        <template v-slot:cell(Status)="row">
          <h5 v-if="row.item.is_submitted">
            <b-badge v-if="setdate(row.item)" variant="danger"
              ><span class="oi oi-thumb-down"></span> Delay</b-badge
            >
          </h5>
          <h5 v-if="row.item.is_submitted">
            <b-badge v-if="!setdate(row.item)" variant="success"
              ><span class="oi oi-thumb-up"></span> On-time</b-badge
            >
          </h5>
        </template>
        <template v-slot:cell(actions)="row">
          <b-link
            class="btn btn-outline-secondary btn-sm"
            :href="
              'http://hbku-portal/sites/QEERI/App-Operation/MonthlyReport/' +
              row.item.file_name
            "
            target="_blank"
            v-if="row.item.is_submitted"
          >
            <span class="oi oi-eye"></span
          ></b-link>
          <a
            v-if="row.item.is_submitted"
            :href="
              'http://hbku-portal/sites/QEERI/App-Operation/MonthlyReport/' +
              row.item.file_name
            "
            download
            class="btn btn-outline-secondary btn-sm"
            style="margin-left: 5px"
            ><span class="oi oi-data-transfer-download"></span
          ></a>
        </template>

        <template #table-busy>
          <div class="text-center my-2">
            <b-spinner class="align-middle"></b-spinner>
            <strong>Loading...</strong>
          </div>
        </template>
      </b-table>
    </b-col>
  </div>
</template>
<script>
import dataAccess from "@/data_access/MonthlyReportBLL";

import monthSelectPlugin from "flatpickr/dist/plugins/monthSelect/index.js";
import "flatpickr/dist/plugins/monthSelect/style.css";
import moment from "moment";

import JSZip from "jszip";
import JSZipUtils from "jszip-utils";

export default {
  data() {
    return {
      monthSelect: {
        plugins: [
          new monthSelectPlugin({
            shorthand: true,
            dateFormat: "M/Y",
          }),
        ],
      },
      items: [],
      show: false,
      filter: moment().format("MMM/YYYY"),
      fields: [
        "selected",
        {
          key: "staff_name",
          sortable: true,
          label: "Name",
        },
        {
          key: "center",
          sortable: true,
          label: "Center",
        },
        {
          key: "report_to_name",
          sortable: true,
          label: "Line Manager",
        },
        {
          key: "status_check",
          sortable: false,
          label: "Submission Status",
        },
        {
          key: "Status",
          sortable: false,
          label: "On-time Status",
        },
        {
          key: "Create",
          sortable: false,
          label: "Upload Date",
        },
        {
          key: "actions",
          sortable: false,
          label: "Attachment",
        },
      ],
      isItemsLoaded: false,
      collModel: [],
      selected: [],
      center: "All",
      report_type: "Direct Reporting",
    };
  },
  methods: {
    changeCenter(event) {
      this.loadData();
    },
    changeReportType(event) {
      this.loadData();
    },
    onRowSelected(items) {
      this.selected = items;
    },
    selectAllRows() {
      this.$refs.selectableTable.selectAllRows();
    },
    clearSelected() {
      this.$refs.selectableTable.clearSelected();
    },
    setdate(item) {
      var targetdate = moment(String("24/" + item.month));

      var actualdate = moment(String(item.Created));

      var uploadyear = moment(String(item.Created)).year();

      if (uploadyear > 2021) {
        if (actualdate > targetdate) {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    },
    loadData() {
      this.collModel = [];
      this.isItemsLoaded = true;
      if (this.report_type == "All QEERI Staff") {
        dataAccess.getManagement(this.center, this.filter).then((data) => {
          this.collModel = data;
          this.isItemsLoaded = false;
        });
      } else {
        dataAccess
          .get(this.$store.state.currentUser.id, this.filter)
          .then((data) => {
            this.collModel = data;
            this.isItemsLoaded = false;
          });
      }
    },
    downloadSelected() {
      if (this.selected.length > 0) {
        this.show = true;
        var zip = new JSZip();
        zipFiles(zip, this.selected, 0, this, function (content) {
          saveAs(content[0], content[1].filter + "_monthly_reports.zip");
          content[1].show = false;
        });
      }
    },
    downloadData() {
      this.show = true;
      if (this.report_type == "All QEERI Staff") {
        dataAccess.getManagement(this.center, this.filter).then((data) => {
          if (data.length > 0) {
            var zip = new JSZip();
            zipFiles(zip, data, 0, this, function (content) {
              saveAs(content[0], content[1].filter + "_monthly_reports.zip");
              content[1].show = false;
            });
          }
        });
      } else {
        dataAccess
          .get(this.$store.state.currentUser.id, this.filter)
          .then((data) => {
            if (data.length > 0) {
              var zip = new JSZip();
              zipFiles(zip, data, 0, this, function (content) {
               
                saveAs(content[0], content[1].filter + "_monthly_reports.zip");
                content[1].show = false;
              });
            }
          });
      }
    },
    filterData(selectedDates, dateStr, instance) {
      this.collModel = [];
      this.isItemsLoaded = true;
      if (this.report_type == "All QEERI Staff") {
        dataAccess.getManagement(this.center, dateStr).then((data) => {
          this.collModel = data;
          this.isItemsLoaded = false;
        });
      } else {
        dataAccess
          .get(this.$store.state.currentUser.id, dateStr)
          .then((data) => {
            this.collModel = data;
            this.isItemsLoaded = false;
          });
      }
    },
  },
  mounted() {
    this.loadData();
  },
};

function zipFiles(zip, files, index, vm, complete) {
  index = index || 0;
  if (files[index].file_name != "") {
    var curFile = files[index].file_name;

    var fileurl =
      "http://hbku-portal/sites/QEERI/App-Operation/MonthlyReport/" +
      files[index].file_name;
    JSZipUtils.getBinaryContent(fileurl, function (err, data) {
      if (err) {
        throw err; // or handle the error
      }
      zip.file(curFile, data, { binary: true });
      index++;
      if (index < files.length) {
        zipFiles(zip, files, index, vm, complete);
      } else {
        zip.generateAsync({ type: "blob" }).then(function (content) {
          complete([content, vm]);
        });
      }
    });
  } else {
    index++;
    if (index < files.length) {
      zipFiles(zip, files, index, vm, complete);
    } else {
      zip.generateAsync({ type: "blob" }).then(function (content) {
        complete([content, vm]);
      });
    }
  }
}

var saveAs =
  saveAs ||
  // IE 10+ (native saveAs)
  (typeof navigator !== "undefined" &&
    navigator.msSaveOrOpenBlob &&
    navigator.msSaveOrOpenBlob.bind(navigator)) ||
  // Everyone else
  (function (view) {
    "use strict";
    // IE <10 is explicitly unsupported
    if (
      typeof navigator !== "undefined" &&
      /MSIE [1-9]\./.test(navigator.userAgent)
    ) {
      return;
    }
    var doc = view.document,
      // only get URL when necessary in case BlobBuilder.js hasn't overridden it yet
      get_URL = function () {
        return view.URL || view.webkitURL || view;
      },
      URL = view.URL || view.webkitURL || view,
      save_link = doc.createElementNS("http://www.w3.org/1999/xhtml", "a"),
      can_use_save_link = !view.externalHost && "download" in save_link,
      click = function (node) {
        var event = doc.createEvent("MouseEvents");
        event.initMouseEvent(
          "click",
          true,
          false,
          view,
          0,
          0,
          0,
          0,
          0,
          false,
          false,
          false,
          false,
          0,
          null
        );
        node.dispatchEvent(event);
      },
      webkit_req_fs = view.webkitRequestFileSystem,
      req_fs =
        view.requestFileSystem || webkit_req_fs || view.mozRequestFileSystem,
      throw_outside = function (ex) {
        (view.setImmediate || view.setTimeout)(function () {
          throw ex;
        }, 0);
      },
      force_saveable_type = "application/octet-stream",
      fs_min_size = 0,
      deletion_queue = [],
      process_deletion_queue = function () {
        var i = deletion_queue.length;
        while (i--) {
          var file = deletion_queue[i];
          if (typeof file === "string") {
            // file is an object URL
            URL.revokeObjectURL(file);
          } else {
            // file is a File
            file.remove();
          }
        }
        deletion_queue.length = 0; // clear queue
      },
      dispatch = function (filesaver, event_types, event) {
        event_types = [].concat(event_types);
        var i = event_types.length;
        while (i--) {
          var listener = filesaver["on" + event_types[i]];
          if (typeof listener === "function") {
            try {
              listener.call(filesaver, event || filesaver);
            } catch (ex) {
              throw_outside(ex);
            }
          }
        }
      },
      FileSaver = function (blob, name) {
        // First try a.download, then web filesystem, then object URLs
        var filesaver = this,
          type = blob.type,
          blob_changed = false,
          object_url,
          target_view,
          get_object_url = function () {
            var object_url = get_URL().createObjectURL(blob);
            deletion_queue.push(object_url);
            return object_url;
          },
          dispatch_all = function () {
            dispatch(
              filesaver,
              "writestart progress write writeend".split(" ")
            );
          },
          // on any filesys errors revert to saving with object URLs
          fs_error = function () {
            // don't create more object URLs than needed
            if (blob_changed || !object_url) {
              object_url = get_object_url(blob);
            }
            if (target_view) {
              target_view.location.href = object_url;
            } else {
              window.open(object_url, "_blank");
            }
            filesaver.readyState = filesaver.DONE;
            dispatch_all();
          },
          abortable = function (func) {
            return function () {
              if (filesaver.readyState !== filesaver.DONE) {
                return func.apply(this, arguments);
              }
            };
          },
          create_if_not_found = { create: true, exclusive: false },
          slice;
        filesaver.readyState = filesaver.INIT;
        if (!name) {
          name = "download";
        }
        if (can_use_save_link) {
          object_url = get_object_url(blob);
          // FF for Android has a nasty garbage collection mechanism
          // that turns all objects that are not pure javascript into 'deadObject'
          // this means `doc` and `save_link` are unusable and need to be recreated
          // `view` is usable though:
          doc = view.document;
          save_link = doc.createElementNS("http://www.w3.org/1999/xhtml", "a");
          save_link.href = object_url;
          save_link.download = name;
          var event = doc.createEvent("MouseEvents");
          event.initMouseEvent(
            "click",
            true,
            false,
            view,
            0,
            0,
            0,
            0,
            0,
            false,
            false,
            false,
            false,
            0,
            null
          );
          save_link.dispatchEvent(event);
          filesaver.readyState = filesaver.DONE;
          dispatch_all();
          return;
        }
        // Object and web filesystem URLs have a problem saving in Google Chrome when
        // viewed in a tab, so I force save with application/octet-stream
        // http://code.google.com/p/chromium/issues/detail?id=91158
        if (view.chrome && type && type !== force_saveable_type) {
          slice = blob.slice || blob.webkitSlice;
          blob = slice.call(blob, 0, blob.size, force_saveable_type);
          blob_changed = true;
        }
        // Since I can't be sure that the guessed media type will trigger a download
        // in WebKit, I append .download to the filename.
        // https://bugs.webkit.org/show_bug.cgi?id=65440
        if (webkit_req_fs && name !== "download") {
          name += ".download";
        }
        if (type === force_saveable_type || webkit_req_fs) {
          target_view = view;
        }
        if (!req_fs) {
          fs_error();
          return;
        }
        fs_min_size += blob.size;
        req_fs(
          view.TEMPORARY,
          fs_min_size,
          abortable(function (fs) {
            fs.root.getDirectory(
              "saved",
              create_if_not_found,
              abortable(function (dir) {
                var save = function () {
                  dir.getFile(
                    name,
                    create_if_not_found,
                    abortable(function (file) {
                      file.createWriter(
                        abortable(function (writer) {
                          writer.onwriteend = function (event) {
                            target_view.location.href = file.toURL();
                            deletion_queue.push(file);
                            filesaver.readyState = filesaver.DONE;
                            dispatch(filesaver, "writeend", event);
                          };
                          writer.onerror = function () {
                            var error = writer.error;
                            if (error.code !== error.ABORT_ERR) {
                              fs_error();
                            }
                          };
                          "writestart progress write abort"
                            .split(" ")
                            .forEach(function (event) {
                              writer["on" + event] = filesaver["on" + event];
                            });
                          writer.write(blob);
                          filesaver.abort = function () {
                            writer.abort();
                            filesaver.readyState = filesaver.DONE;
                          };
                          filesaver.readyState = filesaver.WRITING;
                        }),
                        fs_error
                      );
                    }),
                    fs_error
                  );
                };
                dir.getFile(
                  name,
                  { create: false },
                  abortable(function (file) {
                    // delete file if it already exists
                    file.remove();
                    save();
                  }),
                  abortable(function (ex) {
                    if (ex.code === ex.NOT_FOUND_ERR) {
                      save();
                    } else {
                      fs_error();
                    }
                  })
                );
              }),
              fs_error
            );
          }),
          fs_error
        );
      },
      FS_proto = FileSaver.prototype,
      saveAs = function (blob, name) {
        return new FileSaver(blob, name);
      };
    FS_proto.abort = function () {
      var filesaver = this;
      filesaver.readyState = filesaver.DONE;
      dispatch(filesaver, "abort");
    };
    FS_proto.readyState = FS_proto.INIT = 0;
    FS_proto.WRITING = 1;
    FS_proto.DONE = 2;

    FS_proto.error =
      FS_proto.onwritestart =
      FS_proto.onprogress =
      FS_proto.onwrite =
      FS_proto.onabort =
      FS_proto.onerror =
      FS_proto.onwriteend =
        null;

    view.addEventListener("unload", process_deletion_queue, false);
    saveAs.unload = function () {
      process_deletion_queue();
      view.removeEventListener("unload", process_deletion_queue, false);
    };
    return saveAs;
  })(
    (typeof self !== "undefined" && self) ||
      (typeof window !== "undefined" && window) ||
      this.content
  );
</script>