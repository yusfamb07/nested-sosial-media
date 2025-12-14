"use client";

import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const NetworkMap = dynamic(
  () => import("@/components/charts/network-map").then((mod) => mod.NetworkMap),
  { ssr: false }
);

// Mock Data from User Request
const NETWORK_DATA = {
  nodes: [
    {
      id: 0,
      label: "Profiling",
    },
    {
      id: "68dff08caaa4e877d30f492a",
      label: "BURUH",
    },
    {
      id: "Suara Rakyat Terlupakan",
      label: "Suara Rakyat Terlupakan",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/88ff7ebc83a9471a8b77b529a75f5b14_WhatsApp%20Image%202025-12-08%20at%2018.29.17_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=11e6564eb14c701fc7bffd08b47a09bb10e4ec0f6ab1b8e358de274078b76f5e",
    },
    {
      id: "Unknown-1",
      label: "Unknown",
    },
    {
      id: "Unknown-2",
      label: "Unknown",
    },
    {
      id: "Instagram - suararakyatterlupakan.id",
      label: "Instagram - suararakyatterlupakan.id",
    },
    {
      id: "3321052404880004ABDUL GOPUR",
      label: "ABDUL GOPUR",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/1df2196af3a8455ab7b302838557a610_3321052404880004_1_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=b6464a15e1a3f53704aacd083444f534ed70614119c0dc5ba6aa7a60abbe00ba",
    },
    {
      id: "332105240488000424-04-1988",
      label: "24-04-1988",
    },
    {
      id: "3321052404880004DEMAK",
      label: "DEMAK",
    },
    {
      id: "3321052404880004Unknown - Unknown",
      label: "Unknown - Unknown",
    },
    {
      id: "3216080205720007WINARSO",
      label: "WINARSO",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/a049073ca8414ac39e296555048bee83_3216080205720007_Screenshot_%20%281%29_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=fb2ed0aa4a76c9fb8dd44b5d4d7d6b1018a8f3f53a2a730268ca0bdcc07c4092",
    },
    {
      id: "321608020572000702-05-1972",
      label: "02-05-1972",
    },
    {
      id: "3216080205720007JAKARTA",
      label: "JAKARTA",
    },
    {
      id: "3216080205720007Unknown - Unknown",
      label: "Unknown - Unknown",
    },
    {
      id: "3175050602630005SAMSURI",
      label: "SAMSURI",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/b914868f5c104562aa1b36141b41ea55_3175050602630005_Screenshot_%20%287%29_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=7fcc4239817fae844532bb5ccba714a16eb7151c14e1c94df0bb215baf475062",
    },
    {
      id: "317505060263000506-02-1963",
      label: "06-02-1963",
    },
    {
      id: "3175050602630005JAKARTA",
      label: "JAKARTA",
    },
    {
      id: "3175050602630005Unknown - Unknown",
      label: "Unknown - Unknown",
    },
    {
      id: "3277021802730009SABILAR ROSYAD",
      label: "SABILAR ROSYAD",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/391a8f3174e646e1b5035e3c8a896d87_3277021802730009_Screenshot_%20%284%29_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=96fdc4513bd1de9e294a5d2ffadbb1090addd9efa017f8661467522ba42a8a7e",
    },
    {
      id: "327702180273000918-02-1973",
      label: "18-02-1973",
    },
    {
      id: "3277021802730009SURABAYA",
      label: "SURABAYA",
    },
    {
      id: "3277021802730009Unknown - Unknown",
      label: "Unknown - Unknown",
    },
    {
      id: "3276050905780007ROY TANDA ANUGRAH SIHOTANG",
      label: "ROY TANDA ANUGRAH SIHOTANG",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/0048314ed58b4530b98bbe1841291095_3276050905780007_Screenshot_%20%287%29_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=b708f60aefc9fc162c7efafacfa5c402b286406bba58acf7fa62ca6b066f764f",
    },
    {
      id: "327605090578000709-05-1978",
      label: "09-05-1978",
    },
    {
      id: "3276050905780007BOGOR",
      label: "BOGOR",
    },
    {
      id: "3276050905780007Unknown - Unknown",
      label: "Unknown - Unknown",
    },
    {
      id: "3603012505660005RIDEN HATAM AZIZ",
      label: "RIDEN HATAM AZIZ",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/483745a0dfdb499caf2808f26e7f0539_3603012505660005_Screenshot_%20%281%29_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=1cc76c571833c3a759d985e4ca5f374d57388ef792c90fe3b49ff82e5f0a14a9",
    },
    {
      id: "360301250566000525-05-1966",
      label: "25-05-1966",
    },
    {
      id: "3603012505660005BEKASI",
      label: "BEKASI",
    },
    {
      id: "3603012505660005Unknown - Unknown",
      label: "Unknown - Unknown",
    },
    {
      id: "3175070208880010IKHSAN RAHARJO",
      label: "IKHSAN RAHARJO",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/8ef7ac33c807409194cdc82b3f2e34f8_3175070208880010_Screenshot_%20%281%29_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=5b21319fd0d5aff420f7bbd58cb8ea1cd96c87d7fd6965d6099ef8a0538d8261",
    },
    {
      id: "317507020888001002-08-1988",
      label: "02-08-1988",
    },
    {
      id: "3175070208880010JAKARTA",
      label: "JAKARTA",
    },
    {
      id: "3175070208880010Instagram - ixnraharjo",
      label: "Instagram - ixnraharjo",
    },
    {
      id: "3216060607650018FERRI NUZARLI",
      label: "FERRI NUZARLI",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/05d42d1b97d64229bf4578e635ccd5c6_3216060607650018_Screenshot_%20%283%29_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=19e2a3553e4a7eff5679c7ff7ec48aaf8506f04e9782fea5b2f7686db46e9fca",
    },
    {
      id: "321606060765001806-07-1965",
      label: "06-07-1965",
    },
    {
      id: "3216060607650018MEDAN",
      label: "MEDAN",
    },
    {
      id: "3216060607650018Unknown - Unknown",
      label: "Unknown - Unknown",
    },
    {
      id: "3175021209560008DRS.H.DIDI SUPRIJADI",
      label: "DRS.H.DIDI SUPRIJADI",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/8cc4dfc5bfa64a9fa0102ae1247bbe54_3175021209560008_Screenshot_%20%286%29_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=858c8826cf2330153aff6888d827c82c1a3e83715f9a9fa6c890e13ec642c7ee",
    },
    {
      id: "317502120956000812-09-1956",
      label: "12-09-1956",
    },
    {
      id: "3175021209560008JATIBARANG",
      label: "JATIBARANG",
    },
    {
      id: "3175021209560008Unknown - Unknown",
      label: "Unknown - Unknown",
    },
    {
      id: "3174070112680008RAMIDI",
      label: "RAMIDI",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/2b7112e21c5a4704b379ec3839120368_3174070112680008_Screenshot_%20%283%29_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=6104a4a2cf651d8a7cefb2de4a83493c3da0ecacf030deb8343d2b47a43065c2",
    },
    {
      id: "317407011268000801-12-1968",
      label: "01-12-1968",
    },
    {
      id: "3174070112680008BANJARNEGARA",
      label: "BANJARNEGARA",
    },
    {
      id: "3174070112680008Unknown - Unknown",
      label: "Unknown - Unknown",
    },
    {
      id: "3175050507680009IR H SAID IQBAL",
      label: "IR H SAID IQBAL",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/9b61addc7b944cbd8829499acea13bb6_3175050507680009_Screenshot_1_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=ebb10199e8c7740e35e465f77b8461cfdad7eb7ee2a64beb76c2209c664c6269",
    },
    {
      id: "317505050768000905-07-1968",
      label: "05-07-1968",
    },
    {
      id: "3175050507680009JAKARTA",
      label: "JAKARTA",
    },
    {
      id: "3175050507680009Unknown - Unknown",
      label: "Unknown - Unknown",
    },
    {
      id: "3275052808580013R ABDULLAH",
      label: "R ABDULLAH",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/6a59e1c0062d41dbbe09caea9773a34a_3275052808580013_Screenshot_1_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=3a5fc68270e3a36576b66ce5d155916084ea489e954596fce31ecd9ed13d75aa",
    },
    {
      id: "327505280858001328-08-1958",
      label: "28-08-1958",
    },
    {
      id: "3275052808580013PURWOREJO",
      label: "PURWOREJO",
    },
    {
      id: "3275052808580013Unknown - Unknown",
      label: "Unknown - Unknown",
    },
    {
      id: "3174061105720011I L H A M S Y A H",
      label: "I L H A M S Y A H",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/079433831e544b12baf6c7dcb95828e9_3174061105720011_Screenshot_1_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=92965f871589d23754b7986c80c7aaf84bac1cedcf6ad8bc7c72805b65218993",
    },
    {
      id: "317406110572001111-05-1972",
      label: "11-05-1972",
    },
    {
      id: "3174061105720011PAYAKUMBUH",
      label: "PAYAKUMBUH",
    },
    {
      id: "3174061105720011Instagram - ilhamsyah_pb",
      label: "Instagram - ilhamsyah_pb",
    },
    {
      id: "1771022309720007HENDRIK HUTAGALUNG",
      label: "HENDRIK HUTAGALUNG",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/ba714f3fcabe440e9586fb89598fd3d4_1771022309720007_Screenshot_1_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=5c5e9eb01ac64949b6a36e6168df2a967588ba7a2ff701b6f57b18e989b1b8be",
    },
    {
      id: "177102230972000723-09-1972",
      label: "23-09-1972",
    },
    {
      id: "1771022309720007LUBUK LINGGAU",
      label: "LUBUK LINGGAU",
    },
    {
      id: "1771022309720007Facebook - hendrik.hutagalung.9",
      label: "Facebook - hendrik.hutagalung.9",
    },
    {
      id: "3602182711770004FRANSISCUS XAVERIUS FARNEUBUN",
      label: "FRANSISCUS XAVERIUS FARNEUBUN",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/a03aa3c7a7cf4e2f9aa84ba16532782b_3602182711770004_Screenshot_1_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=281c61174d9c2e1fcae85c863f7f55aae1a58aa147349a529b9d65f7b6103686",
    },
    {
      id: "360218271177000427-11-1977",
      label: "27-11-1977",
    },
    {
      id: "3602182711770004AMBON",
      label: "AMBON",
    },
    {
      id: "3602182711770004Facebook - fransiscus.xaverius.farneubun",
      label: "Facebook - fransiscus.xaverius.farneubun",
    },
    {
      id: "3673010407700002AGUS RULI ARDIANSYAH",
      label: "AGUS RULI ARDIANSYAH",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/557d34e107984765be4e9cc07968ff84_3673010407700002_1_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=4ad734bcd24c4c6a4d12451058722a1117ceb3bce5164d507c938ba9592f7ef8",
    },
    {
      id: "367301040770000204-07-1970",
      label: "04-07-1970",
    },
    {
      id: "3673010407700002JAKARTA",
      label: "JAKARTA",
    },
    {
      id: "3673010407700002Instagram - agusruliardiansyah",
      label: "Instagram - agusruliardiansyah",
    },
    {
      id: "3175021104770001AGUS SUPRIYADI",
      label: "AGUS SUPRIYADI",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/c39911e05be745c7ac6799905488bdea_3175021104770001_Screenshot_1_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=ad53af6d5e48d546c6cfc33918d88c879f9ca2cee89acd777223c1cfb4ad4e86",
    },
    {
      id: "317502110477000111-04-1977",
      label: "11-04-1977",
    },
    {
      id: "3175021104770001JAKARTA",
      label: "JAKARTA",
    },
    {
      id: "3175021104770001Unknown - Unknown",
      label: "Unknown - Unknown",
    },
    {
      id: "3205020107790002AJAT SUDRAJAT",
      label: "AJAT SUDRAJAT",
      shape: "circularImage",
      image:
        "https://sgp2.vultrobjects.com/gotham/profiling/small/0a5f7b1a35914b5383fb940e5591e844_3205020107790002_Screenshot_1_thumbnail.jpg?response-content-type=image%2Fjpeg&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=1CN27J342DG8VEPIOAUH%2F20251213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251213T093012Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=48f8a26a253f0ab9ab629e4745e4487d5914547275fda6fb533ee88a68a82083",
    },
    {
      id: "320502010779000201-07-1979",
      label: "01-07-1979",
    },
    {
      id: "3205020107790002GARUT",
      label: "GARUT",
    },
    {
      id: "3205020107790002Unknown - Unknown",
      label: "Unknown - Unknown",
    },
  ],
  edges: [
    {
      from: 0,
      to: "68dff08caaa4e877d30f492a",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "Suara Rakyat Terlupakan",
    },
    {
      from: "Suara Rakyat Terlupakan",
      to: "Unknown-1",
    },
    {
      from: "Suara Rakyat Terlupakan",
      to: "Unknown-2",
    },
    {
      from: "Suara Rakyat Terlupakan",
      to: "Instagram - suararakyatterlupakan.id",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "3321052404880004ABDUL GOPUR",
    },
    {
      from: "3321052404880004ABDUL GOPUR",
      to: "332105240488000424-04-1988",
    },
    {
      from: "3321052404880004ABDUL GOPUR",
      to: "3321052404880004DEMAK",
    },
    {
      from: "3321052404880004ABDUL GOPUR",
      to: "3321052404880004Unknown - Unknown",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "3216080205720007WINARSO",
    },
    {
      from: "3216080205720007WINARSO",
      to: "321608020572000702-05-1972",
    },
    {
      from: "3216080205720007WINARSO",
      to: "3216080205720007JAKARTA",
    },
    {
      from: "3216080205720007WINARSO",
      to: "3216080205720007Unknown - Unknown",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "3175050602630005SAMSURI",
    },
    {
      from: "3175050602630005SAMSURI",
      to: "317505060263000506-02-1963",
    },
    {
      from: "3175050602630005SAMSURI",
      to: "3175050602630005JAKARTA",
    },
    {
      from: "3175050602630005SAMSURI",
      to: "3175050602630005Unknown - Unknown",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "3277021802730009SABILAR ROSYAD",
    },
    {
      from: "3277021802730009SABILAR ROSYAD",
      to: "327702180273000918-02-1973",
    },
    {
      from: "3277021802730009SABILAR ROSYAD",
      to: "3277021802730009SURABAYA",
    },
    {
      from: "3277021802730009SABILAR ROSYAD",
      to: "3277021802730009Unknown - Unknown",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "3276050905780007ROY TANDA ANUGRAH SIHOTANG",
    },
    {
      from: "3276050905780007ROY TANDA ANUGRAH SIHOTANG",
      to: "327605090578000709-05-1978",
    },
    {
      from: "3276050905780007ROY TANDA ANUGRAH SIHOTANG",
      to: "3276050905780007BOGOR",
    },
    {
      from: "3276050905780007ROY TANDA ANUGRAH SIHOTANG",
      to: "3276050905780007Unknown - Unknown",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "3603012505660005RIDEN HATAM AZIZ",
    },
    {
      from: "3603012505660005RIDEN HATAM AZIZ",
      to: "360301250566000525-05-1966",
    },
    {
      from: "3603012505660005RIDEN HATAM AZIZ",
      to: "3603012505660005BEKASI",
    },
    {
      from: "3603012505660005RIDEN HATAM AZIZ",
      to: "3603012505660005Unknown - Unknown",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "3175070208880010IKHSAN RAHARJO",
    },
    {
      from: "3175070208880010IKHSAN RAHARJO",
      to: "317507020888001002-08-1988",
    },
    {
      from: "3175070208880010IKHSAN RAHARJO",
      to: "3175070208880010JAKARTA",
    },
    {
      from: "3175070208880010IKHSAN RAHARJO",
      to: "3175070208880010Instagram - ixnraharjo",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "3216060607650018FERRI NUZARLI",
    },
    {
      from: "3216060607650018FERRI NUZARLI",
      to: "321606060765001806-07-1965",
    },
    {
      from: "3216060607650018FERRI NUZARLI",
      to: "3216060607650018MEDAN",
    },
    {
      from: "3216060607650018FERRI NUZARLI",
      to: "3216060607650018Unknown - Unknown",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "3175021209560008DRS.H.DIDI SUPRIJADI",
    },
    {
      from: "3175021209560008DRS.H.DIDI SUPRIJADI",
      to: "317502120956000812-09-1956",
    },
    {
      from: "3175021209560008DRS.H.DIDI SUPRIJADI",
      to: "3175021209560008JATIBARANG",
    },
    {
      from: "3175021209560008DRS.H.DIDI SUPRIJADI",
      to: "3175021209560008Unknown - Unknown",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "3174070112680008RAMIDI",
    },
    {
      from: "3174070112680008RAMIDI",
      to: "317407011268000801-12-1968",
    },
    {
      from: "3174070112680008RAMIDI",
      to: "3174070112680008BANJARNEGARA",
    },
    {
      from: "3174070112680008RAMIDI",
      to: "3174070112680008Unknown - Unknown",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "3175050507680009IR H SAID IQBAL",
    },
    {
      from: "3175050507680009IR H SAID IQBAL",
      to: "317505050768000905-07-1968",
    },
    {
      from: "3175050507680009IR H SAID IQBAL",
      to: "3175050507680009JAKARTA",
    },
    {
      from: "3175050507680009IR H SAID IQBAL",
      to: "3175050507680009Unknown - Unknown",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "3275052808580013R ABDULLAH",
    },
    {
      from: "3275052808580013R ABDULLAH",
      to: "327505280858001328-08-1958",
    },
    {
      from: "3275052808580013R ABDULLAH",
      to: "3275052808580013PURWOREJO",
    },
    {
      from: "3275052808580013R ABDULLAH",
      to: "3275052808580013Unknown - Unknown",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "3174061105720011I L H A M S Y A H",
    },
    {
      from: "3174061105720011I L H A M S Y A H",
      to: "317406110572001111-05-1972",
    },
    {
      from: "3174061105720011I L H A M S Y A H",
      to: "3174061105720011PAYAKUMBUH",
    },
    {
      from: "3174061105720011I L H A M S Y A H",
      to: "3174061105720011Instagram - ilhamsyah_pb",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "1771022309720007HENDRIK HUTAGALUNG",
    },
    {
      from: "1771022309720007HENDRIK HUTAGALUNG",
      to: "177102230972000723-09-1972",
    },
    {
      from: "1771022309720007HENDRIK HUTAGALUNG",
      to: "1771022309720007LUBUK LINGGAU",
    },
    {
      from: "1771022309720007HENDRIK HUTAGALUNG",
      to: "1771022309720007Facebook - hendrik.hutagalung.9",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "3602182711770004FRANSISCUS XAVERIUS FARNEUBUN",
    },
    {
      from: "3602182711770004FRANSISCUS XAVERIUS FARNEUBUN",
      to: "360218271177000427-11-1977",
    },
    {
      from: "3602182711770004FRANSISCUS XAVERIUS FARNEUBUN",
      to: "3602182711770004AMBON",
    },
    {
      from: "3602182711770004FRANSISCUS XAVERIUS FARNEUBUN",
      to: "3602182711770004Facebook - fransiscus.xaverius.farneubun",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "3673010407700002AGUS RULI ARDIANSYAH",
    },
    {
      from: "3673010407700002AGUS RULI ARDIANSYAH",
      to: "367301040770000204-07-1970",
    },
    {
      from: "3673010407700002AGUS RULI ARDIANSYAH",
      to: "3673010407700002JAKARTA",
    },
    {
      from: "3673010407700002AGUS RULI ARDIANSYAH",
      to: "3673010407700002Instagram - agusruliardiansyah",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "3175021104770001AGUS SUPRIYADI",
    },
    {
      from: "3175021104770001AGUS SUPRIYADI",
      to: "317502110477000111-04-1977",
    },
    {
      from: "3175021104770001AGUS SUPRIYADI",
      to: "3175021104770001JAKARTA",
    },
    {
      from: "3175021104770001AGUS SUPRIYADI",
      to: "3175021104770001Unknown - Unknown",
    },
    {
      from: "68dff08caaa4e877d30f492a",
      to: "3205020107790002AJAT SUDRAJAT",
    },
    {
      from: "3205020107790002AJAT SUDRAJAT",
      to: "320502010779000201-07-1979",
    },
    {
      from: "3205020107790002AJAT SUDRAJAT",
      to: "3205020107790002GARUT",
    },
    {
      from: "3205020107790002AJAT SUDRAJAT",
      to: "3205020107790002Unknown - Unknown",
    },
  ],
};

export default function NetworkPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header with Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Network Map
          </h1>
          <p className="text-muted-foreground">
            Visualize connections between profiles and entities.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="w-[240px] justify-start text-left font-normal"
          >
            <Calendar className="mr-2 h-4 w-4" />
            <span>Select time range</span>
          </Button>
          <Select defaultValue="all">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select affiliation" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Affiliations</SelectItem>
              <SelectItem value="government">Government</SelectItem>
              <SelectItem value="political">Political Parties</SelectItem>
              <SelectItem value="media">Media</SelectItem>
            </SelectContent>
          </Select>
          <Button className="bg-pink-600 hover:bg-pink-700 text-white">
            Apply
          </Button>
        </div>
      </div>

      {/* Network Map Visualization */}
      <NetworkMap data={NETWORK_DATA} />
    </div>
  );
}
