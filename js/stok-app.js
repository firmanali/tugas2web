var app = new Vue({
    el: '#app',

    watch: {
        filterUpbjj(newVal, oldVal) {
            console.log(this.stokTemporary)
            if (newVal === 'Semua') {
                if(this.stokTemporary.length > 0){
                    this.stok = this.filterKategori!="Semua" ? this.stokTemporary.filter(item => item.kategori == this.filterKategori) : this.stokTemporary;
                }
            } else {
                if(this.stokTemporary.length == 0){
                    this.stokTemporary = this.stok;
                }
                this.stok = this.stokTemporary.length > 0 ? this.stokTemporary.filter(item => this.filterKategori!="Semua" ? item.upbjj == newVal && item.kategori == this.filterKategori : item.upbjj == newVal)
                    : this.stok.filter(item => this.filterKategori!="Semua" ? item.upbjj == newVal && item.kategori == this.filterKategori : item.upbjj == newVal);
            }
        },
        filterKategori(newVal, oldVal) {
            if(newVal === "Semua"){
                if(this.stokTemporary.length > 0){
                    this.stok = this.filterUpbjj!="Semua" ? this.stokTemporary.filter(item => item.upbjj = this.filterUpbjj) : this.stokTemporary;
                }
            } else {
                if (this.stokTemporary.length == 0) {
                    this.stokTemporary = this.stok;
                }
                this.stok = this.stokTemporary.length > 0 ? this.stokTemporary.filter(item => this.filterUpbjj!="Semua" ? item.kategori == newVal && item.upbjj == this.filterUpbjj : item.kategori == newVal)
                    : this.stok.filter(item => this.filterUpbjj!="Semua" ? item.kategori == newVal && item.upbjj == this.filterUpbjj : item.kategori == newVal);
            }
        }
    },

    methods: {
        stockChecker () {
            if (this.stokTemporary.length == 0) {
                this.stokTemporary = this.stok;
            }
            this.stok = this.stok?.length > 0 ? this.stok.filter(item => item.qty < item.safety) : this.stokTemporary?.filter(item => item.qty < item.safety);
            this.isNeedToRestock = true;
        },

        reset(){
            if (this.stokTemporary.length > 0) {
                this.stok = this.stokTemporary;
                this.filterUpbjj = "Semua";
                this.filterKategori = "Semua";
                this.isNeedToRestock = false;
            }
        },

        sort(value) {
            this.stok = this.stokTemporary?.length > 0 ? this.stokTemporary.sort((a, b) => a[value].localeCompare(b[value])):this.stok.sort((a, b) => a[value].localeCompare(b[value]));
        },

        openModal() {
            this.showModal = true;
            console.log(this.showModal);
        },

        closeModal(){
            this.showModal = false
            this.add = {
                kode: "",
                judul: "",
                kategori: "",
                upbjj: "",
                lokasiRak: "",
                harga:0,
                qty: "",
                safety: "",
                catatanHTML: "",
                isEdited: false,}
        },

        addBuku(){
            if (Object.values(this.add).every(v => v !== '')){
                this.stok.push(this.add)
                this.closeModal()
            }else {
                alert("Data tidak lengkap")
            }
        }
    },

    data: {
        upbjjList: ["Semua", "Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
        filterUpbjj: "Semua",
        kategoriList: ["Semua", "MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
        filterKategori: "Semua",
        stokTemporary: [],
        isNeedToRestock: false,
        showModal: false,
        add: {
            kode: "",
            judul: "",
            kategori: "",
            upbjj: "",
            lokasiRak: "",
            harga:0,
            qty: "",
            safety: "",
            catatanHTML: "",
            isEdited: false,
        },
        stok: [
            {
                kode: "EKMA4116",
                judul: "Pengantar Manajemen",
                kategori: "MK Wajib",
                upbjj: "Jakarta",
                lokasiRak: "R1-A3",
                harga: 65000,
                qty: 28,
                safety: 20,
                catatanHTML: "<em>Edisi 2024, cetak ulang</em>",
                isEdited: false
            },
            {
                kode: "EKMA4115",
                judul: "Pengantar Akuntansi",
                kategori: "MK Wajib",
                upbjj: "Jakarta",
                lokasiRak: "R1-A4",
                harga: 60000,
                qty: 7,
                safety: 15,
                catatanHTML: "<strong>Cover baru</strong>",
                isEdited: false
            },
            {
                kode: "BIOL4201",
                judul: "Biologi Umum (Praktikum)",
                kategori: "Praktikum",
                upbjj: "Surabaya",
                lokasiRak: "R3-B2",
                harga: 80000,
                qty: 12,
                safety: 10,
                catatanHTML: "Butuh <u>pendingin</u> untuk kit basah",
                isEdited: false
            },
            {
                kode: "FISIP4001",
                judul: "Dasar-Dasar Sosiologi",
                kategori: "MK Pilihan",
                upbjj: "Makassar",
                lokasiRak: "R2-C1",
                harga: 55000,
                qty: 2,
                safety: 8,
                catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder",
                isEdited: false
            }
        ],
    }
});