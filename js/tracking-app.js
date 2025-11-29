var app = new Vue({
    el: '#app',

    computed: {
        detailPaket() {
            return this.paket.filter(item => item.kode == this.add.paket);
        }
    },

    methods: {

        openModal() {
            this.showModal = true
            const year = new Date().getFullYear();
            this.add.nomorDO = `DO${year}-${(this.tracking.length + 1).toString().padStart(4, '0')}`
            this.add.tanggalKirim = new Date().toISOString().split('T')[0];
        },

        closeModal() {
            this.showModal = false
            this.add = {
                nomorDO: "",
                nim: "",
                nama: "",
                status:"",
                ekspedisi: "",
                paket: "",
                tanggalKirim: "",
                harga: 0,
            }
        },

        addDO() {
            if (Object.values(this.add).every(v => v !== '')) {
                this.tracking.push({nomorDO: this.add.nomorDO, dataTracking: {
                        nim: this.add.nim,
                        nama: this.add.nama,
                        status: this.add.status,
                        ekspedisi: this.add.ekspedisi,
                        paket: this.add.paket,
                        tanggalKirim: this.add.tanggalKirim,
                        harga: this.add.harga,
                        perjalanan: [{waktu: new Date().toISOString().replace('T',' ').substring(0,19), keterangan:"Penerimaan di Loket: TANGSEL"}],
                    }})
                this.closeModal()
            } else {
                alert("Data tidak lengkap")
            }
        },

        track(){
            this.showStatus = true
            this.valueTracking = this.tracking.find(item => item.nomorDO == this.nomorDOInput)
            if(!this.valueTracking?.nomorDO){
                alert("Nomor DO Tidak Ditemukan!")
            }
        }
    },
    data: {
        showModal: false,
        showStatus: false,
        nomorDOInput: "",
        valueTracking: {},
        add: {
            nomorDO: "",
            nim: "",
            nama: "",
            status: "Dalam Perjalanan",
            ekspedisi: "",
            paket: "",
            tanggalKirim: "",
            harga: 0,
        },
        pengirimanList: [
            {kode: "REG", nama: "Reguler (3-5 hari)"},
            {kode: "EXP", nama: "Ekspres (1-2 hari)"}
        ],
        paket: [
            {kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116", "EKMA4115"], harga: 120000},
            {kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201", "FISIP4001"], harga: 140000}
        ],
        tracking: [
            {
                nomorDO: "DO2025-0001",
                dataTracking: {
                    nim: "123456789",
                    nama: "Rina Wulandari",
                    status: "Dalam Perjalanan",
                    ekspedisi: "JNE",
                    tanggalKirim: "2025-08-25",
                    paket: "PAKET-UT-001",
                    total: 120000,
                    perjalanan: [
                        {waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL"},
                        {waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL"},
                        {waktu: "2025-08-26 08:44:01", keterangan: "Diteruskan ke Kantor Tujuan"}
                    ]
                }
            }
        ]
    }
});
