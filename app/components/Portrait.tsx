import { ViewTransition } from "react";
import Image from "next/image";

/* Le même nom sur les deux pages : la photo glisse d'une page à l'autre. */
export default function Portrait() {
  return (
    <ViewTransition name="portrait" share="morph" default="none">
      <div className="portrait">
        <Image src="/photo-profil.jpeg" alt="Portrait d'Auldy Bouesso Bantsimba" fill preload sizes="270px" />
      </div>
    </ViewTransition>
  );
}
