import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NotesMedicalIconLight as NotesMedicalIconLightClassic, NotesMedicalIconRegular as NotesMedicalIconRegularClassic, NotesMedicalIconSolid as NotesMedicalIconSolidClassic, NotesMedicalIconThin as NotesMedicalIconThinClassic } from "../static/classic/n.js";
import { NotesMedicalIconDefault as NotesMedicalIconDefaultDuotone, NotesMedicalIconLight as NotesMedicalIconLightDuotone, NotesMedicalIconRegular as NotesMedicalIconRegularDuotone, NotesMedicalIconThin as NotesMedicalIconThinDuotone } from "../static/duotone/n.js";
import { NotesMedicalIconLight as NotesMedicalIconLightSharp, NotesMedicalIconRegular as NotesMedicalIconRegularSharp, NotesMedicalIconSolid as NotesMedicalIconSolidSharp, NotesMedicalIconThin as NotesMedicalIconThinSharp } from "../static/sharp/n.js";
import { NotesMedicalIconLight as NotesMedicalIconLightSharpDuotone, NotesMedicalIconRegular as NotesMedicalIconRegularSharpDuotone, NotesMedicalIconSolid as NotesMedicalIconSolidSharpDuotone, NotesMedicalIconThin as NotesMedicalIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NotesMedicalIconLightClassic,
    "regular": NotesMedicalIconRegularClassic,
    "solid": NotesMedicalIconSolidClassic,
    "thin": NotesMedicalIconThinClassic,
  },
  "duotone": {
    "default": NotesMedicalIconDefaultDuotone,
    "light": NotesMedicalIconLightDuotone,
    "regular": NotesMedicalIconRegularDuotone,
    "thin": NotesMedicalIconThinDuotone,
  },
  "sharp": {
    "light": NotesMedicalIconLightSharp,
    "regular": NotesMedicalIconRegularSharp,
    "solid": NotesMedicalIconSolidSharp,
    "thin": NotesMedicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": NotesMedicalIconLightSharpDuotone,
    "regular": NotesMedicalIconRegularSharpDuotone,
    "solid": NotesMedicalIconSolidSharpDuotone,
    "thin": NotesMedicalIconThinSharpDuotone,
  },
};

export const NotesMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
