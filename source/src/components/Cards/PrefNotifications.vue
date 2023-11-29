<template>
    <div>
        <h3 class="mb-2">
            Notification Alerts ({{ errorCount }})
            <i class="mx-2 tim-icons icon-alert-circle-exc red-icon"></i>
        </h3>
        <hr class="white-line">
        <div class="alert-list">
            <div v-for="(prefweb, index) in sortedPrefwebs" :key="index">
                <template v-if="prefweb.healthy === 'Error'">
                    <div class="prefalert prefalert-danger d-flex justify-content-between rounded" role="alert">
                        <div>
                            <strong>{{ prefweb.name }} is in error state! </strong>
                            {{ prefweb.errordetail }}
                        </div>
                        <div>Error occurred at {{ prefweb.failtime }} </div>
                    </div>
                </template>
                <template v-if="prefweb.healthy === 'Success' && prefweb.showSuccessNotification">
                    <div class="prefalert prefalert-success d-flex justify-content-between rounded" role="alert">
                        <div>
                            <strong>{{ prefweb.name }} has recovered!</strong>
                            Previous status: {{ prefweb.previousStatus }}
                        </div>
                        <div>Recovered at {{ prefweb.recoveredTime }}</div>
                    </div>
                </template>
            </div>
        </div>
    </div>
</template>
  
<script>
export default {
    props: {
        prefwebs: Array,
    },
    computed: {
        errorCount() {
            return this.prefwebs.filter((prefweb) => prefweb.healthy === 'Error').length;
        },
        sortedPrefwebs() {
            return this.prefwebs.slice().sort((a, b) => {
                return new Date(a.failtime) - new Date(b.failtime);
            });
        },
    },
    methods: {
        checkStatusChange() {
            this.prefwebs.forEach((prefweb) => {
                if (prefweb.healthy === 'Success' && prefweb.previousStatus === 'Error') {
                    prefweb.previousStatus = 'Success';
                } else if (prefweb.healthy === 'Error') {
                    prefweb.previousStatus = 'Error';
                }
            });
        },
    },
    created() {
        setInterval(this.checkStatusChange, 1000);
    },
};
</script>