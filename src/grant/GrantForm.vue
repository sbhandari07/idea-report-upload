<template>
  <b-container fluid class="py-4 new-grant-form">
    <b-overlay :show="show" rounded="sm">
      <!-- Title Bar -->
      <div
        class="title-bar rounded-2xl shadow-md text-white p-4 mb-4 d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center">
          <h2 class="m-0 h3 font-weight-bold">Grant Form</h2>
        </div>
        <b-button variant="light" class="ml-auto text-dark font-weight-semibold"
          @click="$router ? $router.go(-1) : window.history.back()">
          <i class="fas fa-arrow-left mr-2"></i>Back
        </b-button>
      </div>
      <!-- Validation Summary -->
      <b-alert v-if="showSummary && $v.$invalid" variant="danger" show class="shadow-sm">
        <div class="d-flex align-items-start">
          <i class="fas fa-triangle-exclamation mr-2 mt-1"></i>
          <div>
            <strong>Please correct the highlighted fields below.</strong>
            <div class="small mt-1">All required fields must be completed before submitting.</div>
          </div>
        </div>
      </b-alert>

      <b-row>
        <!-- Left Column -->
        <b-col lg="12">

          <!-- Project Information -->
          <b-card no-body class="mb-4 shadow-sm rounded-2xl">
            <b-card-header class="section-header">
              <i class="fas fa-file-signature mr-2"></i> Project Information
            </b-card-header>
            <b-card-body>

              <b-row>
                <b-col md="6">
                  <b-form-group label="Funding Agency *" label-for="fundingAgency" :state="state('fundingAgency')"
                    description="Enter the name of the funding agency.">
                    <b-form-input id="fundingAgency" v-model.trim="form.fundingAgency" :state="state('fundingAgency')"
                      placeholder="e.g., Qatar National Research Fund"></b-form-input>
                    <b-form-invalid-feedback>Funding Agency is required.</b-form-invalid-feedback>
                  </b-form-group>
                </b-col>
                <b-col md="6">
                  <b-form-group label="Call Name *" label-for="callName" :state="state('callName')">
                    <b-form-input id="callName" v-model.trim="form.callName" :state="state('callName')"
                      placeholder="e.g., NPRP-2025"></b-form-input>
                    <b-form-invalid-feedback>Call name is required.</b-form-invalid-feedback>
                  </b-form-group>
                </b-col>
              </b-row>
              <b-row>
                <b-col md="6">
                  <b-form-group label="Project Name *" label-for="projectName" :state="state('projectName')">
                    <b-form-input id="projectName" v-model.trim="form.projectName" :state="state('projectName')"
                      placeholder="Enter project title"></b-form-input>
                    <b-form-invalid-feedback>Project name is required.</b-form-invalid-feedback>
                  </b-form-group>
                </b-col>
                <b-col md="6">
                  <b-form-group label="Project Code *" label-for="projectCode" :state="state('projectCode')">
                    <b-form-input id="projectCode" v-model.trim="form.projectCode" :state="state('projectCode')"
                      placeholder="e.g., QEERI-ENG-2025-001"></b-form-input>
                    <b-form-invalid-feedback>Project code is required.</b-form-invalid-feedback>
                  </b-form-group>
                </b-col>
              </b-row>
              <b-row>
                <!-- Start Date -->
                <b-col md="2">
                  <b-form-group label="Start Date *" label-for="startDate" :state="state('startDate')">
                    <!-- Use one of these (datepicker or native input) -->
                    <b-form-datepicker id="startDate" v-model="form.startDate" :state="state('startDate')"
                      placeholder="Select start date" />
                    <!-- Fallback:
      <b-form-input id="startDate" type="date"
                    v-model="form.startDate"
                    :state="state('startDate')"/> -->
                    <b-form-invalid-feedback>Start date is required.</b-form-invalid-feedback>
                  </b-form-group>
                </b-col>

                <!-- End Date -->
                <b-col md="2">
                  <b-form-group label="End Date *" label-for="endDate" :state="state('endDate')">
                    <b-form-datepicker id="endDate" v-model="form.endDate" :state="state('endDate')"
                      placeholder="Select end date" />
                    <!-- Fallback:
      <b-form-input id="endDate" type="date"
                    v-model="form.endDate"
                    :state="state('endDate')"/> -->
                    <b-form-invalid-feedback>End date must be on/after start date.</b-form-invalid-feedback>
                  </b-form-group>
                </b-col>

                <!-- Number of Years (auto, read-only) -->
                <b-col md="2">
                  <b-form-group label="Number of Years *" label-for="years" :state="state('years')">
                    <b-input-group>
                      <b-form-input id="years" type="number" min="1" step="1" v-model.number="form.years"
                        :state="state('years')" readonly />
                      <b-input-group-append><b-input-group-text>yrs</b-input-group-text></b-input-group-append>
                    </b-input-group>
                    <b-form-invalid-feedback>Provide valid dates to calculate years (min 1).</b-form-invalid-feedback>
                  </b-form-group>
                </b-col>
              </b-row>

              <b-row>
                <b-col md="12">
                  <b-form-group label="Abstract *" label-for="abstract" :state="state('abstract')">
                    <b-form-textarea id="abstract" rows="3" max-rows="8" :state="state('abstract')"
                      v-model.trim="form.abstract" placeholder="Brief project abstract..."></b-form-textarea>
                    <b-form-invalid-feedback>Abstract is required.</b-form-invalid-feedback>
                  </b-form-group>
                </b-col>
              </b-row>
            </b-card-body>
          </b-card>

          <!-- Budget -->
          <b-card no-body class="mb-4 shadow-sm rounded-2xl">
            <b-card-header class="section-header bg-success text-white">
              <i class="fas fa-coins mr-2"></i> Budget
            </b-card-header>
            <b-card-body>


              <b-row class="mb-3">
                <b-col md="6">
                  <b-form-group label="Total Grant Amount (QAR) *"
                    :state="submitted ? !$v.form.totalGrant.$invalid : null">
                    <b-input-group>
                      <b-input-group-prepend is-text>QAR</b-input-group-prepend>
                      <b-form-input type="number" step="0.01" min="0" v-model.number="form.totalGrant" :readonly="true"
                        :state="submitted ? !$v.form.totalGrant.$invalid : null" />
                    </b-input-group>

                    <!-- only show after submit or once you want to enforce -->
                    <b-form-invalid-feedback v-if="submitted && $v.form.totalGrant.$invalid">
                      Total Grant must be greater than 0.
                    </b-form-invalid-feedback>

                    <small class="text-muted">Auto-calculated from the table below.</small>
                  </b-form-group>
                </b-col>
              </b-row>

              <!-- Year-by-year grid -->
              <b-table-simple bordered small responsive class="budget-year-table">
                <b-thead class="thead-dark">
                  <b-tr>
                    <b-th style="min-width:140px">Category</b-th>
                    <b-th v-for="(label, idx) in yearLabels" :key="'y-h-' + idx" class="text-center">
                      {{ label }}
                    </b-th>
                    <b-th class="text-right">Total</b-th>
                  </b-tr>
                </b-thead>

                <b-tbody>
                  <b-tr v-for="cat in budgetCategories" :key="'row-' + cat.key">
                    <b-td><strong>{{ cat.label }}</strong></b-td>

                    <b-td v-for="(label, yIdx) in yearLabels" :key="cat.key + '-' + yIdx">
                      <b-form-input type="number" min="0" step="0.01" v-model.number="form.budgetByYear[cat.key][yIdx]"
                        class="text-right" placeholder="0.00" />
                    </b-td>

                    <b-td class="text-right font-weight-bold">
                      {{ formatCurrency(rowTotals[cat.key] || 0) }}
                    </b-td>
                  </b-tr>
                </b-tbody>

                <b-tfoot>
                  <b-tr class="font-weight-bold table-info">
                    <b-th>Total</b-th>
                    <b-th v-for="(label, yIdx) in yearLabels" :key="'y-f-' + yIdx" class="text-right">
                      {{ formatCurrency(colTotals[yIdx] || 0) }}
                    </b-th>
                    <b-th class="text-right">{{ formatCurrency(grandTotal) }}</b-th>
                  </b-tr>
                </b-tfoot>
              </b-table-simple>




              <!-- Category totals (mirrors Row Totals) -->
              <div class="mt-3 d-flex flex-wrap">
                <div class="mr-4 mb-2"><strong>Personnel:</strong> {{ formatCurrency(rowTotals.personnel || 0) }}</div>
                <div class="mr-4 mb-2"><strong>Consumables:</strong> {{ formatCurrency(rowTotals.consumables || 0) }}
                </div>
                <div class="mr-4 mb-2"><strong>Equipment:</strong> {{ formatCurrency(rowTotals.equipment || 0) }}</div>
                <div class="mr-4 mb-2"><strong>Travel:</strong> {{ formatCurrency(rowTotals.travel || 0) }}</div>
                <div class="ml-auto mb-2"><strong>Grand Total:</strong> {{ formatCurrency(grandTotal) }}</div>
              </div>

            </b-card-body>
          </b-card>

          <!-- Team -->
          <b-card no-body class="mb-4 shadow-sm rounded-2xl">
            <b-card-header class="section-header bg-primary text-white">
              <i class="fas fa-users mr-2"></i> Team
            </b-card-header>
            <b-card-body>
              <b-row>
                <b-col md="6">
                  <b-form-group label="LPI Name *" :state="$v.form.lpiId.$dirty ? !$v.form.lpiId.$invalid : null">
                    <v-select label="Title" taggable push-tags placeholder="Choose from list or type a new name"
                      :options="peopleOptions" v-model="form.lpiId" :class="{
                        'is-invalid': $v.form.lpiId.$error,
                        'is-valid': $v.form.lpiId.$dirty && !$v.form.lpiId.$invalid
                      }" :aria-invalid="$v.form.lpiId.$error ? 'true' : null" @input="$v.form.lpiId.$touch()"
                      @blur="$v.form.lpiId.$touch()" />
                    <b-form-invalid-feedback v-if="$v.form.lpiId.$error">
                      LPI is required.
                    </b-form-invalid-feedback>
                  </b-form-group>
                </b-col>
                <b-col md="6">
                  <b-form-group label="LPI Institution *"
                    :state="$v.form.lpiInstitution.$dirty ? !$v.form.lpiInstitution.$invalid : null">
                    <v-select :options="institutionChoices" v-model="form.lpiInstitution" taggable push-tags
                      placeholder="Choose or type an institution" :class="{
                        'is-invalid': $v.form.lpiInstitution.$error,
                        'is-valid': $v.form.lpiInstitution.$dirty && !$v.form.lpiInstitution.$invalid
                      }" :aria-invalid="$v.form.lpiInstitution.$error ? 'true' : null"
                      @input="$v.form.lpiInstitution.$touch()" @blur="$v.form.lpiInstitution.$touch()"
                      @tag="addInstitutionOption" />
                    <b-form-invalid-feedback v-if="$v.form.lpiInstitution.$error">
                      LPI Institution is required.
                    </b-form-invalid-feedback>
                  </b-form-group>
                </b-col>
              </b-row>

              <div class="subsection-title d-flex justify-content-between align-items-center">
                <div><i class="fas fa-user-tie mr-2 text-primary"></i>Principal Investigators (PI)</div><b-button
                  size="sm" variant="primary" @click="addPI"><i class="fas fa-plus mr-1"></i>Add PI</b-button>
              </div>
              <b-alert show variant="light" v-if="form.pis.length === 0" class="empty-state mb-3"><i
                  class="fas fa-circle-info mr-2"></i>No Principal Investigators added yet. Click "Add PI".</b-alert>
              <b-list-group class="mb-3" v-if="form.pis.length">
                <b-list-group-item v-for="(pi, i) in form.pis" :key="'pi-' + i" class="rounded-lg">
                  <b-row>
                    <b-col md="5">
                      <b-form-group label="PI Name *"
                        :state="$v.form.pis.$each[i].personId.$dirty ? !$v.form.pis.$each[i].personId.$invalid : null">
                        <v-select :options="peopleOptions" taggable push-tags label="Title" v-model="pi.personId"
                          :class="{ 'is-invalid': $v.form.pis.$each[i].personId.$error }"
                          :aria-invalid="$v.form.pis.$each[i].personId.$error ? 'true' : null"
                          @input="$v.form.pis.$each[i].personId.$touch()"
                          @blur="$v.form.pis.$each[i].personId.$touch()" />
                        <b-form-invalid-feedback v-if="$v.form.pis.$each[i].personId.$error">
                          PI name is required.
                        </b-form-invalid-feedback>
                      </b-form-group>


                    </b-col>
                    <b-col md="6">
                      <b-form-group label="Institution *"
                        :state="$v.form.pis.$each[i].institution.$dirty ? !$v.form.pis.$each[i].institution.$invalid : null">
                        <v-select :options="institutionChoices" taggable push-tags style="width:95%"
                          placeholder="Choose or type an institution" v-model="pi.institution"
                          :class="{ 'is-invalid': $v.form.pis.$each[i].institution.$error }"
                          :aria-invalid="$v.form.pis.$each[i].institution.$error ? 'true' : null"
                          @input="$v.form.pis.$each[i].institution.$touch()"
                          @blur="$v.form.pis.$each[i].institution.$touch()" @tag="addInstitutionOption" />
                        <b-form-invalid-feedback v-if="$v.form.pis.$each[i].institution.$error">
                          Institution is required.
                        </b-form-invalid-feedback>

                      </b-form-group>

                    </b-col>
                    <b-col md="1" class="d-flex align-items-center">
                      <b-button size="sm" variant="danger" class="delete-btn" @click="removePI(i)" title="Delete">
                        <i class="fas fa-trash mr-1"></i>Delete
                      </b-button>
                    </b-col>
                  </b-row>
                </b-list-group-item>
              </b-list-group>

              <div class="subsection-title mt-4 d-flex justify-content-between align-items-center">
                <div><i class="fas fa-id-badge mr-2 text-success"></i>Postdocs / Students / RAs / Engineers</div>
                <b-button size="sm" variant="success" @click="addMember"><i class="fas fa-plus mr-1"></i>Add
                  Member</b-button>
              </div>
              <b-alert show variant="light" v-if="form.members.length === 0" class="empty-state mb-2"><i
                  class="fas fa-circle-info mr-2"></i>No members added yet. Click "Add Member".</b-alert>
              <b-list-group v-if="form.members.length">
                <b-list-group-item v-for="(m, i) in form.members" :key="'m-' + i" class="rounded-lg">
                  <b-row>
                    <b-col md="4">
                      <b-form-group label="Type *"
                        :state="$v.form.members.$each[i].type.$dirty ? !$v.form.members.$each[i].type.$invalid : null">
                        <b-form-select :options="memberTypes" v-model="m.type"
                          :state="$v.form.members.$each[i].type.$dirty ? !$v.form.members.$each[i].type.$invalid : null"
                          @change="$v.form.members.$each[i].type.$touch()" />
                        <b-form-invalid-feedback v-if="$v.form.members.$each[i].type.$error">
                          Type is required.
                        </b-form-invalid-feedback>
                      </b-form-group>
                    </b-col>
                    <b-col md="5">
                      <b-form-group label="Name *"
                        :state="$v.form.members.$each[i].personId.$dirty ? !$v.form.members.$each[i].personId.$invalid : null">
                        <v-select :options="peopleOptions" label="Title" v-model="m.personId" taggable push-tags
                          :class="{ 'is-invalid': $v.form.members.$each[i].personId.$error }"
                          :aria-invalid="$v.form.members.$each[i].personId.$error ? 'true' : null"
                          @input="$v.form.members.$each[i].personId.$touch()"
                          @blur="$v.form.members.$each[i].personId.$touch()" />
                        <b-form-invalid-feedback v-if="$v.form.members.$each[i].personId.$error">
                          Name is required.
                        </b-form-invalid-feedback>
                      </b-form-group>
                    </b-col>
                    <b-col md="2">
                      <b-form-group label="Institution *"
                        :state="$v.form.members.$each[i].institution.$dirty ? !$v.form.members.$each[i].institution.$invalid : null">
                        <v-select :options="institutionChoices" taggable push-tags
                          placeholder="Choose or type an institution" v-model="m.institution"
                          :class="{ 'is-invalid': $v.form.members.$each[i].institution.$error }"
                          :aria-invalid="$v.form.members.$each[i].institution.$error ? 'true' : null"
                          @input="$v.form.members.$each[i].institution.$touch()"
                          @blur="$v.form.members.$each[i].institution.$touch()" @tag="addInstitutionOption" />
                        <b-form-invalid-feedback v-if="$v.form.members.$each[i].institution.$error">
                          Institution is required.
                        </b-form-invalid-feedback>
                      </b-form-group>

                    </b-col>
                    <b-col md="1" class="d-flex align-items-center">
                      <b-button size="sm" variant="danger" class="delete-btn " @click="removeMember(i)">
                        <i class="fas fa-trash mr-1"></i>Delete
                      </b-button>
                    </b-col>
                  </b-row>
                </b-list-group-item>
              </b-list-group>
            </b-card-body>
          </b-card>

          <!-- Team Members -->
          <b-card header="Team Members" class="mb-4">

            <!-- Entry row -->
            <b-form @submit.stop.prevent>

              <b-row no-gutters class="align-items-end">
                <!-- User -->
                <b-col md="5" class="pr-md-2 mb-2 mb-md-0">
                  <b-form-group label="User" label-for="tm-user" class="mb-0" :state="tmUserState"
                    invalid-feedback="User is required.">
                    <v-select :options="peopleOptions" label="Title" v-model="teamMemberForm.user" taggable push-tags />
                  </b-form-group>
                </b-col>

                <!-- Role -->
                <b-col md="3" class="px-md-2 mb-2 mb-md-0">
                  <b-form-group label="Role" label-for="tm-role" class="mb-0" :state="tmRoleState"
                    invalid-feedback="Role is required.">
                    <b-form-select id="tm-role" v-model="teamMemberForm.role" :options="roleOptions"
                      :state="tmRoleState" placeholder="Select a role" />
                  </b-form-group>
                </b-col>

                <!-- Allocation (%) -->
                <b-col md="2" class="px-md-2 mb-2 mb-md-0">
                  <b-form-group label="Time allocation (%)" label-for="tm-alloc" class="mb-0" :state="tmAllocState"
                    invalid-feedback="Enter 0–100.">
                    <b-input-group>
                      <b-form-input id="tm-alloc" v-model.number="teamMemberForm.allocation" type="number" min="0"
                        max="100" step="1" :state="tmAllocState" placeholder="e.g. 40" />
                      <b-input-group-append>
                        <b-input-group-text>%</b-input-group-text>
                      </b-input-group-append>
                    </b-input-group>
                  </b-form-group>
                </b-col>

                <!-- Actions -->
                <b-col md="2" class="pl-md-2 d-flex justify-content-end">
                  <div class="btn-group ml-auto">
                    <b-button :disabled="!isTeamMemberFormValid" size="sm" variant="primary" class="mr-2"
                      @click="onAddOrUpdateTeamMember">
                      {{ teamMemberForm._editIndex === null ? 'Add Member' : 'Update Member' }}
                    </b-button>
                    <b-button v-if="teamMemberForm._editIndex !== null" size="sm" variant="outline-secondary"
                      @click="resetTeamMemberForm">
                      Cancel
                    </b-button>
                  </div>
                </b-col>
              </b-row>

            </b-form>

            <!-- Members table -->
            <b-table class="mt-3 tm-table tm-head--indigo" small responsive :items="form.teamMembers"
              :fields="teamTableFields" show-empty empty-text="No team members added yet.">
              <template #cell(user)="row">
                <div>
                  <div class="font-weight-600">{{ row.item.user.Title }}</div>
                </div>
              </template>

              <template #cell(allocation)="row">
                {{ Number(row.item.allocation || 0).toFixed(2) }}%
              </template>

              <template #cell(actions)="row">
                <div class="tm-actions">
                  <b-button size="sm" variant="info" @click="editTeamMember(row.index)"><i
                      class="fas fa-pencil mr-1"></i>Edit</b-button>
                  <b-button size="sm" variant="danger" style="margin-left: 5px;" @click="removeTeamMember(row.index)">
                    <i class="fas fa-trash mr-1"></i> Delete</b-button>
                </div>
              </template>

              <template #thead-top>
                <tr>
                  <th colspan="4" class="text-right pr-3">
                    <small>
                      Total allocation: <b>{{ totalAllocation.toFixed(2) }}%</b>
                    </small>
                  </th>
                </tr>
              </template>
            </b-table>
          </b-card>


          <!-- In‑Kind Contribution (Cost‑Sharing) -->
          <b-card no-body class="mb-4 shadow-sm rounded-2xl">
            <b-card-header class="section-header bg-warning text-dark">
              <i class="fas fa-hand-holding-heart mr-2"></i> In‑Kind Contribution (Cost‑Sharing)
            </b-card-header>
            <b-card-body>
              <!-- A. General Information -->
              <div class="subsection-title d-flex justify-content-between align-items-center">
                <div><i class="fas fa-info-circle mr-2 text-warning"></i>A. General Information</div>
              </div>
              <b-row>
                <b-col md="6">
                  <b-form-group label="Is In‑Kind Contribution Required by Sponsor?">
                    <b-form-radio-group v-model="form.inKind.requiredBySponsor" :options="inKindRequiredOptions" buttons
                      button-variant="outline-secondary" />
                  </b-form-group>
                </b-col>
              </b-row>

              <!-- B. Contribution Details -->
              <!-- B. Contribution Details -->
              <div class="subsection-title mt-3 d-flex justify-content-between align-items-center">
                <div><i class="fas fa-list-alt mr-2 text-warning"></i>B. Contribution Details</div>
                <b-button size="sm" variant="warning" class="text-dark" @click="addContribution"><i
                    class="fas fa-plus mr-1"></i>Add Contribution</b-button>
              </div>


              <b-alert show variant="light" v-if="form.inKind.contributions.length === 0" class="empty-state mb-3">
                <i class="fas fa-circle-info mr-2"></i>No in‑kind contributions added yet. Click "Add Contribution".
              </b-alert>


              <div v-if="form.inKind.contributions.length">
                <b-table :items="form.inKind.contributions" :fields="inKindFields" small responsive="sm"
                  head-variant="light" class="ik-table" bordered>
                  <template #cell(type)="data">
                    <b-form-select v-model="data.item.type" :options="contributionTypeOptions"></b-form-select>
                  </template>
                  <template #cell(otherType)="data">
                    <b-form-input v-if="data.item.type === 'Other'" v-model.trim="data.item.otherType"
                      placeholder="Specify"></b-form-input>
                    <span v-else class="text-muted">—</span>
                  </template>
                  <template #cell(description)="data">
                    <b-form-textarea v-model.trim="data.item.description" rows="1" max-rows="4"
                      placeholder="Description"></b-form-textarea>
                  </template>
                  <template #cell(currency)="data">
                    <b-form-select v-model="data.item.currency" :options="currencyOptions"></b-form-select>
                  </template>
                  <template #cell(value)="data">
                    <b-form-input type="number" step="0.01" min="0" v-model.number="data.item.value"
                      placeholder="0.00"></b-form-input>
                  </template>
                  <template #cell(duration)="data">
                    <b-form-input v-model.trim="data.item.duration" placeholder="e.g., 2 days/month"></b-form-input>
                  </template>
                  <template #cell(projectYears)="data">
                    <b-form-input v-model.trim="data.item.projectYears" placeholder="Y1–Y3"></b-form-input>
                  </template>
                  <template #cell(source)="data">
                    <b-form-input v-model.trim="data.item.source" placeholder="Source"></b-form-input>
                  </template>
                  <template #cell(mandatory)="data">
                    <b-form-select v-model="data.item.mandatory" :options="mandatoryOptions"></b-form-select>
                  </template>
                  <template #cell(actions)="data">
                    <div class="text-right">
                      <b-button size="sm" variant="outline-danger" @click="removeContribution(data.index)"><i
                          class="fas fa-trash"></i></b-button>
                    </div>
                  </template>
                </b-table>
              </div>

              <!-- C. Calculation Reference -->
              <div class="subsection-title mt-3"><i class="fas fa-calculator mr-2 text-warning"></i>C. Calculation
                Reference</div>
              <b-row>
                <b-col md="12">
                  <b-form-group label="Equipment Rate Source">
                    <div class="d-flex align-items-center flex-wrap">
                      <b-form-radio-group v-model="form.inKind.calcRef.equipmentRateSource"
                        :options="equipmentRateOptions" buttons button-variant="outline-secondary" class="mr-2 mb-2" />
                      <b-form-input v-if="form.inKind.calcRef.equipmentRateSource === 'Other'"
                        v-model.trim="form.inKind.calcRef.equipmentRateOther" placeholder="Specify other source"
                        class="mb-2 w-auto" style="min-width: 260px" />
                    </div>
                  </b-form-group>
                </b-col>
                <b-col md="12">
                  <b-form-group label="Personnel Cost Basis">
                    <div class="d-flex align-items-center flex-wrap">
                      <b-form-radio-group v-model="form.inKind.calcRef.personnelCostBasis"
                        :options="personnelCostOptions" class="mr-2 mb-2" buttons button-variant="outline-secondary" />
                      <b-form-input v-if="form.inKind.calcRef.personnelCostBasis === 'Other'"
                        v-model.trim="form.inKind.calcRef.personnelOther" class="mb-2 w-auto" style="min-width: 260px"
                        placeholder="Specify other basis" />
                    </div>
                  </b-form-group>
                </b-col>
              </b-row>

              <!-- D. Declaration -->
              <div class="subsection-title mt-3"><i class="fas fa-file-signature mr-2 text-warning"></i>D. Declaration
              </div>
              <b-alert show variant="light" class="mb-0">
                <b-form-checkbox v-model="form.inKind.declarationAccepted">
                  I certify that the in‑kind contributions listed above are directly related to the scope of this
                  project,
                  are in line with HBKU/SRO guidelines, and will be tracked and reported accordingly.
                </b-form-checkbox>
              </b-alert>
            </b-card-body>
          </b-card>



          <!-- Associations (Optional) -->
          <b-card no-body class="mb-4 shadow-sm rounded-2xl">
            <b-card-header class="section-header bg-info text-white">
              <i class="fas fa-link mr-2"></i> Associations
            </b-card-header>
            <b-card-body>
              <!-- <b-form-group label="Link to QEERI Project">
              <b-form-select v-model="form.qeeriProjectId" :options="projectOptions" text-field="Title"
                value-field="value"></b-form-select>


            </b-form-group> -->

              <b-form-group label="Link to QEERI Project *"
                :state="$v.form.qeeriProject.$dirty ? !$v.form.qeeriProject.$invalid : null">
                <b-form-select v-model="form.qeeriProject" :options="projectOptionsForSelect"
                  :class="{ 'is-invalid': $v.form.qeeriProject.$error }" @change="$v.form.qeeriProject.$touch()" />
                <b-form-invalid-feedback v-if="$v.form.qeeriProject.$error">
                  QEERI Project link is required.
                </b-form-invalid-feedback>
              </b-form-group>
            </b-card-body>
          </b-card>

          <div class="invalid-feedback" style="display: block; font-size: 18px; font-weight: bold" v-if="$v.$error">
            Make sure all mandatory fields (Marked with red) are updated.
          </div>

          <!-- Actions -->
          <div class="d-flex justify-content-center gap-2 mb-5">
            <b-button variant="warning" class="px-4" @click="onSaveDraft">
              <i class="fas fa-save mr-2"></i>Save as Draft
            </b-button>
            <b-button variant="primary" class="px-4" @click="onSubmit">
              <i class="fas fa-paper-plane mr-2"></i>Submit
            </b-button>
            <b-button variant="danger" class="px-4" @click="$router ? $router.go(-1) : window.history.back()">
              <i class="fas fa-times mr-2"></i>Cancel
            </b-button>
          </div>
        </b-col>
      </b-row>

    </b-overlay>
  </b-container>
</template>

<script>
// Vue 2.6.11 + BootstrapVue 2.21.2 + Vuelidate 0.7.6
// Font Awesome (CSS) should be included globally
import { required, minValue } from 'vuelidate/lib/validators'

import daPIBLL from "@/data_access/PIBLL";

import dataAccess from "@/data_access/GABLL";

export default {
  name: 'NewGrantForm',
  data() {
    return {
      show: false,
      submitted: false,
      requestId: 0,
      showSummary: false,
      peopleOptions: [], // [{ text: 'Jane Doe', value: 123 }, ...]
      projectOptions: [], // [{ text: 'QEERI Solar-1', value: 45 }, ...]
      form: {
        teamMembers: [],
        qeeriProject: null,
        fundingAgency: '',
        callName: '',
        projectName: '',
        projectCode: '',
        startDate: null,
        endDate: null,
        years: null,
        totalGrant: null,
        budget: {
          personnel: null,
          consumables: null,
          equipment: null,
          travel: null
        },
        budgetByYear: {
          personnel: [],
          consumables: [],
          equipment: [],
          travel: []
        },
        abstract: '',
        lpiId: null,
        lpiInstitution: '',
        pis: [],
        members: [],
        qeeriProjectId: null,
        inKind: {
          requiredBySponsor: null,
          contributions: [],
          calcRef: { equipmentRateSource: null, equipmentRateOther: '', personnelCostBasis: null, personnelOther: '' },
          declarationAccepted: false
        }
      },
      teamMemberForm: {
        user: null,        // { id, name, email } from peopleOptions.value
        role: '',
        allocation: null,  // number 0..100
        _editIndex: null,  // null = add mode; number = edit row index
      },
      // Role dropdown
      roleOptions: [
        { value: 'LPI', text: 'LPI' },
        { value: 'PI', text: 'PI' },
        { value: 'Post doc', text: 'Post doc' },
        { value: 'RA', text: 'RA' },
        { value: 'Research Associate', text: 'Research Associate' },
        { value: 'Technician', text: 'Technician' },
        { value: 'Engineer', text: 'Engineer' },
        { value: 'Student', text: 'Student' },
      ],

      // Table fields
      teamTableFields: [
        { key: 'user', label: 'User', thStyle: { width: '45%' }, tdClass: 'align-middle' },
        { key: 'role', label: 'Role', thStyle: { width: '20%' }, tdClass: 'align-middle' },
        { key: 'allocation', label: 'Allocation (%)', thStyle: { width: '20%' }, tdClass: 'align-middle' },
        { key: 'actions', label: 'Actions', thStyle: { width: '250px' }, tdClass: 'align-middle' },
      ],
      inKindFields: [
        { key: 'type', label: 'Type' },
        { key: 'otherType', label: 'Other Type' },
        { key: 'description', label: 'Description' },
        { key: 'currency', label: 'Curr.' },
        { key: 'value', label: 'Value' },
        { key: 'duration', label: 'Duration/Frequency' },
        { key: 'projectYears', label: 'Year(s)' },
        { key: 'source', label: 'Source' },
        { key: 'mandatory', label: 'Mand./Vol.' },
        { key: 'actions', label: 'Actions', class: 'text-right', thStyle: { width: '110px' } }
      ],
      memberTypes: [
        { text: 'Postdoc', value: 'Postdoc' },
        { text: 'Student', value: 'Student' },
        { text: 'RA', value: 'RA' },
        { text: 'Engineer', value: 'Engineer' }
      ],
      budgetKeys: [
        { key: 'personnel', label: 'Personnel (QAR)' },
        { key: 'consumables', label: 'Consumables (QAR)' },
        { key: 'equipment', label: 'Equipment (QAR)' },
        { key: 'travel', label: 'Travel (QAR)' }
      ],
      inKindRequiredOptions: [
        { text: 'Yes', value: 'Yes' },
        { text: 'No', value: 'No' },
        { text: 'Encouraged/Optional', value: 'Optional' }
      ],
      contributionTypeOptions: [
        { text: 'Consumables', value: 'Consumables' },
        { text: 'Equipment Usage', value: 'Equipment Usage' },
        { text: 'Personnel Effort', value: 'Personnel Effort' },
        { text: 'Travel', value: 'Travel' },
        { text: 'Other', value: 'Other' }
      ],
      currencyOptions: [
        { text: 'QAR', value: 'QAR' },
        { text: 'USD', value: 'USD' }
      ],
      institutionOptions: [
        { text: '— Select —', value: null },
        { text: 'QEERI', value: 'QEERI' },
        { text: 'QBRI', value: 'QBRI' },
        { text: 'QCRI', value: 'QCRI' },
        { text: 'HBKU', value: 'HBKU' }
      ],
      mandatoryOptions: [
        { text: 'Mandatory', value: 'Mandatory' },
        { text: 'Voluntary', value: 'Voluntary' }
      ],
      equipmentRateOptions: [
        { text: 'Lab Committee Approved Rate', value: 'Lab Committee Approved Rate' },
        { text: 'Other', value: 'Other' }
      ],
      personnelCostOptions: [
        { text: 'SRO Standard Rates', value: 'HR/Planning Standard Rates' },
        { text: 'Other', value: 'Other' }
      ]
    }
  },
  validations: {
    form: {
      qeeriProject: { required },
      fundingAgency: { required },
      callName: { required },
      projectName: { required },
      projectCode: { required },
      startDate: { required },
      endDate: {
        required,
        isAfterStart(value) {
          if (!value || !this.form.startDate) return true
          return new Date(value) >= new Date(this.form.startDate)
        }
      },
      years: { required, minValue: minValue(1) },
      totalGrant: { required, minValue: minValue(0.01) }, // > 0
      abstract: { required },
      lpiId: { required },
      lpiInstitution: { required },
      pis: {
        $each: {
          personId: { required },
          institution: { required }
        }
      },
      members: {
        $each: {
          type: { required },
          personId: { required },
          institution: { required }
        }
      }
      // Optional arrays intentionally left without required
    }
  },
  watch: {
    'form.budgetByYear': {
      handler() {
        this.syncCategoryTotals()
        // ensure validation runs/visible for read-only total
        if (this.$v && this.$v.form && this.$v.form.totalGrant) {
          this.$v.form.totalGrant.$touch()
        }
      },
      deep: true
    },
    // when either date changes → recompute years AND resize the grid
    'form.startDate'(v) {
      this.updateYears()
      this.ensureBudgetGrid()
    },
    'form.endDate'(v) {
      this.updateYears()
      this.ensureBudgetGrid()
    },

    // if you allow manual override of years
    'form.years': 'ensureBudgetGrid',

    // keep totals in sync with cell edits
    'form.budgetByYear': {
      handler() { this.syncCategoryTotals() },
      deep: true
    }
  },
  computed: {
    tmUserState() { return this.teamMemberForm.user ? true : null; },
    tmRoleState() { return this.teamMemberForm.role ? true : null; },
    tmAllocState() {
      const v = Number(this.teamMemberForm.allocation);
      return Number.isFinite(v) && v > 0 && v <= 100 ? true : (this.teamMemberForm.allocation == null ? null : false);
    },

    isTeamMemberFormValid() {
      return this.tmUserState === true && this.tmRoleState === true && this.tmAllocState === true;
    },

    totalAllocation() {
      return (this.form.teamMembers || []).reduce((s, r) => s + (Number(r.allocation) || 0), 0);
    },
    budgetByYearNormalized() {
      const labels = this.yearLabels || []
      const out = []
      const src = (this.form && this.form.budgetByYear) || {}
      const cats = ['personnel', 'consumables', 'equipment', 'travel']
      for (let i = 0; i < labels.length; i++) {
        const y = labels[i]
        const row = { year: y }
        cats.forEach(k => { row[k] = parseFloat((src[k] || [])[i] || 0) })
        row.total = row.personnel + row.consumables + row.equipment + row.travel
        out.push(row)
      }
      return out
    },

    // Helpful pre-aggregations you can report on easily
    yearTotalsNormalized() {
      return this.budgetByYearNormalized.map(r => ({ year: r.year, total: r.total }))
    },

    categoryTotalsNormalized() {
      const sum = { personnel: 0, consumables: 0, equipment: 0, travel: 0 }
      this.budgetByYearNormalized.forEach(r => {
        sum.personnel += r.personnel
        sum.consumables += r.consumables
        sum.equipment += r.equipment
        sum.travel += r.travel
      })
      return sum
    },
    selectedProject() {
      return (this.projectOptions || []).find(p => p.Id === this.form.qeeriProjectId) || null
    },
    selectedProjectTitle() {
      return this.selectedProject ? this.selectedProject.Title : null
    },
    projectOptionsForSelect() {
      // assuming projectOptions = [{ Id, Title }, ...]
      return (this.projectOptions || []).map(p => ({
        text: `${p.Title}`,               // or `${p.Id} — ${p.Title}` to show both
        value: { Id: p.Id, Title: p.Title }
      }))
    },
    institutionChoices() {
      const src = this.institutionOptions || []
      return src.map(o => (typeof o === 'string' ? o : (o.text || o.value))).filter(Boolean)
    },
    categorySummaries() {
      const meta = {
        personnel: { label: 'Personnel', variant: 'primary', icon: 'fa-user-tie' },
        consumables: { label: 'Consumables', variant: 'info', icon: 'fa-flask' },
        equipment: { label: 'Equipment', variant: 'warning', icon: 'fa-tools' },
        travel: { label: 'Travel', variant: 'success', icon: 'fa-plane' }
      }
      return Object.keys(meta).map(k => {
        const value = (this.rowTotals && this.rowTotals[k]) ? this.rowTotals[k] : 0
        const percent = this.grandTotal ? (value / this.grandTotal) * 100 : 0
        return { key: k, value, percent, ...meta[k] }
      })
    },
    yearLabels() {
      // Prefer start/end dates
      const s = this.form.startDate
      const e = this.form.endDate
      if (s && e) {
        const sd = s instanceof Date ? s : new Date(s)
        const ed = e instanceof Date ? e : new Date(e)
        if (!isNaN(sd) && !isNaN(ed) && ed >= sd) {
          const startY = sd.getFullYear()
          const endY = ed.getFullYear()
          const out = []
          for (let y = startY; y <= endY; y++) out.push(String(y)) // "2025", "2026", ...
          return out
        }
      }

      // Fallback (if user typed a Years count but no dates yet)
      const n = Number(this.form.years) || 0
      if (n > 0) {
        const baseY = s ? (s instanceof Date ? s.getFullYear() : new Date(s).getFullYear()) : new Date().getFullYear()
        return Array.from({ length: n }, (_, i) => String(baseY + i))
      }

      // Show at least one column so the grid is visible before dates are set
      return ['Year 1']
    },

    budgetCategories() {
      // Labels shown on left; keys match budgetByYear keys
      return [
        { key: 'personnel', label: 'Personnel' },
        { key: 'consumables', label: 'Consumables' },
        { key: 'equipment', label: 'Equipment' },
        { key: 'travel', label: 'Travel' }
      ]
    },

    rowTotals() {
      const out = {}
      for (const { key } of this.budgetCategories) {
        const arr = this.form.budgetByYear[key] || []
        out[key] = arr.reduce((a, v) => a + (parseFloat(v) || 0), 0)
      }
      return out
    },

    colTotals() {
      const n = this.yearLabels.length
      const totals = Array(n).fill(0)
      for (const { key } of this.budgetCategories) {
        const arr = this.form.budgetByYear[key] || []
        for (let i = 0; i < n; i++) totals[i] += parseFloat(arr[i] || 0)
      }
      return totals
    },

    grandTotal() {
      return this.colTotals.reduce((a, v) => a + v, 0)
    },
    breakdownSum() {
      const b = this.form.budget
      const sum = ['personnel', 'consumables', 'equipment', 'travel']
        .map(k => parseFloat(b[k] || 0))
        .reduce((a, c) => a + c, 0)
      return sum
    },
    budgetMatch() {
      const total = parseFloat(this.form.totalGrant || 0)
      return Math.abs(this.breakdownSum - total) < 0.01 // allow tiny float tolerance
    },
    percentOfTotal() {
      const total = parseFloat(this.form.totalGrant || 0)
      if (!total) return 0
      return (this.breakdownSum / total) * 100
    },
    budgetProgress() {
      return Math.min(100, Math.round(this.percentOfTotal))
    }
  },
  created() {
    this.loadPeople()
    this.loadProjects()
    this.ensureBudgetGrid()
  },
  methods: {
    setPeopleOptions(spPeopleArray) {
      // spPeopleArray: [{ Id, Title, Email }, ...]
      this.peopleOptions = (spPeopleArray || []).map(p => ({
        value: { id: p.Id || p.ID || p.id, name: p.Title || p.DisplayName || p.Name, email: p.Email || p.EMail || p.UserPrincipalName },
        text: `${p.Title || p.DisplayName || p.Name || 'User'} (${p.Email || p.EMail || p.UserPrincipalName || ''})`.trim(),
      }));
    },

    onAddOrUpdateTeamMember() {
      // if (!this.isTeamMemberFormValid) return;

      const { user, role } = this.teamMemberForm;
      const allocation = Number(this.teamMemberForm.allocation);

      const entry = {
        user,
        role,
        allocation,
      };

      if (this.teamMemberForm._editIndex === null) {
        // Add
        this.form.teamMembers.push(entry);
      } else {
        // Update
        this.$set(this.form.teamMembers, this.teamMemberForm._editIndex, entry);
      }

      this.resetTeamMemberForm();
    },

    editTeamMember(index) {
      const row = this.form.teamMembers[index];
      if (!row) return;

      // Try to locate existing option for the user; if not found, synthesize one
      const opt = this.peopleOptions.find(o => o.value && (o.value.id === row.userId || o.value.email === row.userEmail));
      const userVal = opt ? opt.value : { id: row.userId, name: row.userName, email: row.userEmail };

      this.teamMemberForm = {
        user: row.user,
        role: row.role,
        allocation: Number(row.allocation),
        _editIndex: index,
      };
    },

    removeTeamMember(index) {
      this.form.teamMembers.splice(index, 1);
      // If deleting the row being edited, reset editor
      if (this.teamMemberForm._editIndex === index) this.resetTeamMemberForm();
    },

    resetTeamMemberForm() {
      this.teamMemberForm = {
        user: null,
        role: '',
        allocation: null,
        _editIndex: null,
      };
    },

    // 👉 Call this before saving the form to your backend/SharePoint
    getTeamMembersForSave() {
      // Returns the array exactly as stored in form; stringify if your column is JSON
      return this.form.teamMembers;
    },
    addInstitutionOption(newTag) {
      if (!newTag) return
      // Keep it selectable for the next rows too (dedupe)
      const exists = this.institutionChoices.includes(newTag)
      if (!exists) this.institutionOptions = [...(this.institutionOptions || []), newTag]
      this.form.lpiInstitution = newTag
    },
    ensureBudgetGrid() {
      const n = this.yearLabels.length
      const keys = ['personnel', 'consumables', 'equipment', 'travel']
      keys.forEach(k => {
        if (!this.form.budgetByYear[k]) this.$set(this.form.budgetByYear, k, [])
        const arr = this.form.budgetByYear[k]
        // grow
        while (arr.length < n) arr.push(null)
        // shrink
        if (arr.length > n) arr.splice(n)
      })
      // also re-sync totals after resizing
      this.syncCategoryTotals()
    },
    syncCategoryTotals() {
      // Mirror row totals into your existing per-category fields
      this.form.budget.personnel = this.rowTotals.personnel || 0
      this.form.budget.consumables = this.rowTotals.consumables || 0
      this.form.budget.equipment = this.rowTotals.equipment || 0
      this.form.budget.travel = this.rowTotals.travel || 0
      // And keep Total Grant in sync
      this.form.totalGrant = this.grandTotal
    },
    formatCurrency(val) {
      return new Intl.NumberFormat('en-QA', {
        style: 'currency',
        currency: 'QAR',
        minimumFractionDigits: 2
      }).format(val || 0)
    },
    updateYears() {
      const s = this.form.startDate
      const e = this.form.endDate
      if (!s || !e) { this.form.years = null; return }
      const sd = new Date(s)
      const ed = new Date(e)
      if (isNaN(sd) || isNaN(ed) || ed < sd) { this.form.years = null; return }
      const diffMs = ed.getTime() - sd.getTime()
      // Round UP so partial years count as a full year
      const years = Math.ceil(diffMs / (365.25 * 24 * 60 * 60 * 1000))
      this.form.years = Math.max(1, years)
    },
    addNewOption(newValue) {
      const newOption = { Title: newValue, Id: null, Email: null };
      this.peopleOptions.push(newOption);
      this.form.lpiId = newOption; // optional: auto-select new value
    },
    state(key) {
      if (!this.$v || !this.$v.form) return null
      const node = this.$v.form[key]
      if (!node) return null
      return node.$dirty ? !node.$invalid : null
    },
    formatCurrency(val) {
      return new Intl.NumberFormat('en-QA', { style: 'currency', currency: 'QAR', minimumFractionDigits: 2 }).format(val)
    },
    addPI() {
      this.form.pis.push({ personId: null, institution: null })
    },
    removePI(i) { this.form.pis.splice(i, 1) },
    addMember() {
      this.form.members.push({ type: null, personId: null, institution: null })
    },
    removeMember(i) { this.form.members.splice(i, 1) },

    addContribution() { this.form.inKind.contributions.push({ type: 'Consumables', otherType: '', description: '', currency: 'QAR', value: null, duration: '', projectYears: '', source: '', mandatory: 'Mandatory' }) },
    removeContribution(i) { this.form.inKind.contributions.splice(i, 1) },


    async loadPeople() {

      const users = await daPIBLL.getEmployee();

      this.peopleOptions = users.map((user) =>
        _.pick(user, ["Title", "Id", "Email"])
      );
    },
    async loadProjects() {

      daPIBLL.getAllPFList().then((data) => {

        this.projectOptions = data.map(i => ({ Id: i.Id, Title: i.project_title }))


      });
      // TODO: Replace with SharePoint Projects list fetch
      // this.projectOptions = [
      //   { text: '— Not Linked —', value: null },
      //   { text: 'Solar Desalination Pilot', value: 501 },
      //   { text: 'Grid Flexibility Study', value: 502 }
      // ]
    },

    touchAll() {
      this.$v.$touch()
      this.showSummary = true
    },

    onReset() {
      this.$v.$reset()
      this.showSummary = false
      this.form = {
        fundingAgency: '', callName: '', projectName: '', projectCode: '', years: null,
        totalGrant: null,
        budget: { personnel: null, consumables: null, equipment: null, travel: null },
        abstract: '',
        lpiId: null, lpiInstitution: '',
        pis: [],
        members: [],
        qeeriProjectId: null,
        inKind: {
          requiredBySponsor: null,
          contributions: [],
          calcRef: { equipmentRateSource: null, equipmentRateOther: '', personnelCostBasis: null, personnelOther: '' },
          declarationAccepted: false
        }
      }
    },

    async onSubmit() {
      this.submitted = true
      this.touchAll()                        // $v.$touch()
      this.$v.form.totalGrant.$touch()
      if (this.$v.$invalid) return



      try {
        const payload = this.toSharePointPayload(false)

        payload.QEERIProjectId = this.form.qeeriProject?.Id;

        payload.link_project = JSON.stringify(this.form.qeeriProject);

        console.log(payload)


        dataAccess
          .createUpdateGA(
            this.requestId,
            "Yes",
            this.$store.state.currentUser.id,
            payload.FundingAgency,
            payload.CallName,
            payload.ProjectName,
            payload.ProjectCode,
            payload.StartDate,
            payload.EndDate,
            payload.Years,
            payload.TotalGrant,
            payload.BudgetPersonnel,
            payload.BudgetConsumables,
            payload.BudgetEquipment,
            payload.BudgetTravel,
            payload.Abstract,
            payload.LPIId.Id,
            payload.LPIInstitution,
            payload.PIsJson,
            payload.MembersJson,
            payload.InKindJson,
            payload.budgetByYear,
            payload.QEERIProjectId,
            payload.link_project,
            payload.lpi_details,
            payload.budgetByYearNormalized,
            payload.teamMembers,
          )
          .then((response) => {
            this.show = false;

            this.$router.push({
              name: "Grant Manage",
              params: {
                msgkey: "Success",
              },
            });
          });

      } catch (e) {
        console.error(e)
        this.$bvToast.toast('Submission failed. Please try again.', { title: 'Error', variant: 'danger', solid: true })
      }
    },

    async onSaveDraft() {
      try {
        const payload = this.toSharePointPayload(false)

        payload.QEERIProjectId = this.form.qeeriProject?.Id;

        payload.link_project = JSON.stringify(this.form.qeeriProject);

        console.log(payload)


        var lpiid = null
        if (payload.LPIId) {
          lpiid = payload.LPIId.Id
        }

        dataAccess
          .createUpdateGA(
            this.requestId,
            "No",
            this.$store.state.currentUser.id,
            payload.FundingAgency,
            payload.CallName,
            payload.ProjectName,
            payload.ProjectCode,
            payload.StartDate,
            payload.EndDate,
            payload.Years,
            payload.TotalGrant,
            payload.BudgetPersonnel,
            payload.BudgetConsumables,
            payload.BudgetEquipment,
            payload.BudgetTravel,
            payload.Abstract,
            lpiid,
            payload.LPIInstitution,
            payload.PIsJson,
            payload.MembersJson,
            payload.InKindJson,
            payload.budgetByYear,
            payload.QEERIProjectId,
            payload.link_project,
            payload.lpi_details,
            payload.budgetByYearNormalized,
            payload.teamMembers,
          )
          .then((response) => {
            if (response.status === 201) {
              this.requestId = response.data.d.Id;

              toastSavedSuccess(this, "Succcesfully saved form in draft mode");

              this.show = false;
            }
            if (response.status === 204) {
              toastSavedSuccess(this, "Succcesfully saved form in draft mode");

              this.show = false;
            }
          });
      } catch (e) {
        console.error(e)
        this.$bvToast.toast('Could not save draft. Please try again.', { title: 'Error', variant: 'danger', solid: true })
      }
    },

    toSharePointPayload(asDraft = false) {
      // Map the Vue form to SharePoint List fields
      // Adjust internal field names to match your list
      return {
        FundingAgency: this.form.fundingAgency,
        CallName: this.form.callName,
        ProjectName: this.form.projectName,
        ProjectCode: this.form.projectCode,
        StartDate: this.form.startDate,
        EndDate: this.form.endDate,
        Years: this.form.years,
        TotalGrant: this.form.totalGrant,
        BudgetPersonnel: this.form.budget.personnel,
        BudgetConsumables: this.form.budget.consumables,
        BudgetEquipment: this.form.budget.equipment,
        BudgetTravel: this.form.budget.travel,
        Abstract: this.form.abstract,
        LPIId: this.form.lpiId, // Person/Group field (expects Id)
        LPIInstitution: this.form.lpiInstitution,
        // Store arrays as JSON text or create child lists as needed
        PIsJson: JSON.stringify(this.form.pis),
        MembersJson: JSON.stringify(this.form.members),
        QEERIProjectId: this.form.qeeriProjectId,
        InKindJson: JSON.stringify(this.form.inKind), // Lookup (optional)     
        budgetByYear: JSON.stringify(this.form.budgetByYear),
        lpi_details: JSON.stringify(this.form.lpiId),
        budgetByYearNormalized: JSON.stringify(this.budgetByYearNormalized),
        teamMembers: JSON.stringify(this.getTeamMembersForSave()),
      }
    },

  },
  async mounted() {


    LoadForm(this);

  }
}

function LoadForm(v) {

  v.show = true;

  if (v.$route.params.id) {

    v.requestId = parseInt(v.$route.params.id);

    dataAccess.getGrantByID(v.requestId).then((response) => {
      console.log(response)

      v.form.fundingAgency = response[0].FundingAgency;
      v.form.callName = response[0].CallName;
      v.form.projectName = response[0].ProjectName;
      v.form.projectCode = response[0].ProjectCode;
      v.form.startDate = response[0].StartDate;
      v.form.endDate = response[0].EndDate;
      v.form.years = response[0].Years;

      v.form.totalGrant = response[0].TotalGrant;
      v.form.budget.personnel = response[0].BudgetPersonnel;
      v.form.budget.consumables = response[0].BudgetConsumables;
      v.form.budget.equipment = response[0].BudgetEquipment;
      v.form.budget.travel = response[0].BudgetTravel;
      v.form.abstract = response[0].Abstract;

      v.form.lpiInstitution = response[0].LPIInstitution;

      if (response[0].lpi_details) {
        v.form.lpiId = JSON.parse(response[0].lpi_details);
      }

      if (response[0].PIsJson) {
        v.form.pis = JSON.parse(response[0].PIsJson);
      }

      if (response[0].MembersJson) {
        v.form.members = JSON.parse(response[0].MembersJson);
      }

      if (response[0].InKindJson) {
        v.form.inKind = JSON.parse(response[0].InKindJson);
      }

      if (response[0].budgetByYear) {
        v.form.budgetByYear = JSON.parse(response[0].budgetByYear);
      }

      if (response[0].teamMembers) {
        v.form.teamMembers = JSON.parse(response[0].teamMembers);
      }


      if (response[0].link_project) {
        v.form.qeeriProject = JSON.parse(response[0].link_project);
      }

      v.show = false;


    });
  }
  else {
    v.show = false;
  }
}

function toastSavedSuccess(vm, msg) {
  vm.$bvToast.toast(msg, {
    autoHideDelay: 8000,
    title: `Success`,
    variant: "success",
    toaster: "b-toaster-top-center",
    solid: true,
  });
}

function toastError(vm, error) {
  // use default error message if not available
  if (!error) {
    error = "An error occured";
  }

  // show toast
  vm.$bvToast.toast(error, {
    autoHideDelay: 3000,
    title: `Error`,
    variant: "danger",
    toaster: "b-toaster-top-center",
    solid: true,
  });
}
</script>

<style scoped>
/* Vue 2 deep selector */
::v-deep thead>tr>th {
  border-color: rgba(0, 0, 0, .1);
}

/* Indigo */
.tm-head--indigo ::v-deep thead>tr>th {
  background: #4f46e5;
  /* indigo-600 */
  color: #fff;
}

/* Teal */
.tm-head--teal ::v-deep thead>tr>th {
  background: #0d9488;
  /* teal-600 */
  color: #fff;
}

/* Gold */
.tm-head--gold ::v-deep thead>tr>th {
  background: #b45309;
  /* amber-700 */
  color: #fff;
}

/* Slate */
.tm-head--slate ::v-deep thead>tr>th {
  background: #334155;
  /* slate-700 */
  color: #e5e7eb;
}


/* Make v-select height match Bootstrap inputs */
.pi-row .v-select .vs__dropdown-toggle,
.member-row .v-select .vs__dropdown-toggle {
  height: 38px;
}

/* Reduce extra bottom gap so vertical centering is true center */
.pi-row .form-group,
.member-row .form-group {
  margin-bottom: 0;
}

/* Keep the delete button same height as inputs and center its icon/text */
.delete-btn {
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 .6rem;
}

.v-select.is-invalid .vs__dropdown-toggle {
  border-color: #dc3545;
}

.v-select.is-invalid .vs__dropdown-toggle:focus {
  box-shadow: 0 0 0 .2rem rgba(220, 53, 69, .25);
}

.v-select.is-valid .vs__dropdown-toggle {
  border-color: #28a745;
}


.v-select.is-invalid .vs__dropdown-toggle {
  border-color: #dc3545;
}

.v-select.is-invalid .vs__dropdown-toggle:focus {
  box-shadow: 0 0 0 .2rem rgba(220, 53, 69, .25);
}

.v-select.is-valid .vs__dropdown-toggle {
  border-color: #28a745;
}


.budget-year-table input[type="number"] {
  text-align: right;
  min-width: 110px;
}


.b-form-datepicker,
.b-form-datepicker .form-control {
  height: 38px;
  /* match your form-control height */
}


.col-md-4 {
  position: relative;
  width: 100%;
  padding-right: 15px !important;
  padding-left: 15px !important;
}

.title-bar {
  background: linear-gradient(90deg, #0ea5e9 0%, #10b981 100%);
  color: #fff;
}

.new-grant-form :deep(.section-header) {
  background: linear-gradient(90deg, #f8fafc 0%, #eef2ff 100%);
  color: #1f2937;
  font-weight: 700;
  font-size: 1.25rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #e5e7eb;
}

.rounded-2xl {
  border-radius: 1rem;
}

.sticky-card {
  position: sticky;
  top: 1rem;
}

.subsection-title {
  font-weight: 700;
  font-size: 1.25rem;
  margin: 1rem 0 .5rem;
  padding-left: .5rem;
  border-left: 4px solid #2563eb;
}

.opacity-75 {
  opacity: .85;
}

.gap-2>*+* {
  margin-left: .5rem;
}

.empty-state {
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  color: #334155;
}
</style>
