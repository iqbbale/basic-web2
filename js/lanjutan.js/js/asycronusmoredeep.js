// js itu sigle treaded menyelesaikannya baris berbaris setelah 1 selesai baru jalankan lainnya
// jika multi treaded bisa di kerjakan dengan trad yang berbeda2
// jika blockking itu nunggu dulu 1 nya harus selesai jika belum selesai satunya belum bisaa
// jika unblock maka kebalikannya

// tapi di js ada konsep asych
// jik asyc bisa pindah misal task 1 belum selesai tapi treadnya bisa pindah ke treaded yang lain jika single treaded
// asyc single = conccurency
// jika multi misal ada 3 tread maka bisa di kerjakan bareng2
// asyc multi  = parallelism

// single vs multi = lingkungan eksekusi task
// jika blocking vs nonblockking = teknik ngoding kita

// sycronus vs asycronus = teknik ngoding (http request related)
// concurent vs oaralele  =lingkungan task

// di dalam js ada namanya v8 engine yg di tanam pada web browser dan ada 2 bagian namanya head dan stack
// head digunakan untuk alokasi memori dan variabel function dan hoisting
// stactk untuk execusi task dan funtion calll
