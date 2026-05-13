<template>
    <div>
        <b-container fluid>

            <b-form-group id="input-group-2" label="Request No :" label-for="input-2" style="margin-top: 10px">
                <b-form-input class="form-control" v-model="requestId"></b-form-input>


            </b-form-group>

            <b-form-group id="input-group-2" label="Project Title :" label-for="input-2" style="margin-top: 10px">
                <b-form-input class="form-control" v-model="project_title" placeholder="Project Title"></b-form-input>


            </b-form-group>

            <b-form-group id="input-group-2" label="LPI:" label-for="input-2" style="margin-top: 10px">

                <v-select label="Title" placeholder="Select LPI" :options="user_options" v-model="lpi"></v-select>

            </b-form-group>

            {{ lpi }}
            <div style="
              display: flex;
              flex-wrap: wrap;
              justify-content: center;
              margin-top: 10px;
            ">


                <button class="btn btn-primary" @click="submission()" style="margin-bottom: 10px; margin-left: 5px"
                    type="button">
                    Submit
                    <span class="oi oi-check"></span>
                </button>


            </div>

        </b-container>

    </div>
</template>

<script>

import dataAccess from "@/data_access/PIBLL";

import emailNotification from "@/email_notification/emailservice";


export default {

    data() {
        return {
            user_options: [],
            requestId: 0,
            lpi: null,
            project_title: "",

        };
    },

    async mounted() {


        const users = await dataAccess.getEmployee();

        this.user_options = users.map((user) =>
            _.pick(user, ["Title", "Id", "Email"])
        );

    },
    methods: {

        async submission() {

            var main_req_update = await dataAccess.updateAdmin(this.requestId);

            await emailNotification.sendReturnedNotification(
                this.lpi.Title,
                this.lpi.Email,
                this.project_title
            );

            alert('Done')
        }
    }

}
</script>