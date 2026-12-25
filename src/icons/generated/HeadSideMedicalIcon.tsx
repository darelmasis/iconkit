import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeadSideMedicalIconLight as HeadSideMedicalIconLightClassic, HeadSideMedicalIconRegular as HeadSideMedicalIconRegularClassic, HeadSideMedicalIconSolid as HeadSideMedicalIconSolidClassic, HeadSideMedicalIconThin as HeadSideMedicalIconThinClassic } from "../static/classic/h.js";
import { HeadSideMedicalIconDefault as HeadSideMedicalIconDefaultDuotone, HeadSideMedicalIconLight as HeadSideMedicalIconLightDuotone, HeadSideMedicalIconRegular as HeadSideMedicalIconRegularDuotone, HeadSideMedicalIconThin as HeadSideMedicalIconThinDuotone } from "../static/duotone/h.js";
import { HeadSideMedicalIconLight as HeadSideMedicalIconLightSharp, HeadSideMedicalIconRegular as HeadSideMedicalIconRegularSharp, HeadSideMedicalIconSolid as HeadSideMedicalIconSolidSharp, HeadSideMedicalIconThin as HeadSideMedicalIconThinSharp } from "../static/sharp/h.js";
import { HeadSideMedicalIconLight as HeadSideMedicalIconLightSharpDuotone, HeadSideMedicalIconRegular as HeadSideMedicalIconRegularSharpDuotone, HeadSideMedicalIconSolid as HeadSideMedicalIconSolidSharpDuotone, HeadSideMedicalIconThin as HeadSideMedicalIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeadSideMedicalIconLightClassic,
    "regular": HeadSideMedicalIconRegularClassic,
    "solid": HeadSideMedicalIconSolidClassic,
    "thin": HeadSideMedicalIconThinClassic,
  },
  "duotone": {
    "default": HeadSideMedicalIconDefaultDuotone,
    "light": HeadSideMedicalIconLightDuotone,
    "regular": HeadSideMedicalIconRegularDuotone,
    "thin": HeadSideMedicalIconThinDuotone,
  },
  "sharp": {
    "light": HeadSideMedicalIconLightSharp,
    "regular": HeadSideMedicalIconRegularSharp,
    "solid": HeadSideMedicalIconSolidSharp,
    "thin": HeadSideMedicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeadSideMedicalIconLightSharpDuotone,
    "regular": HeadSideMedicalIconRegularSharpDuotone,
    "solid": HeadSideMedicalIconSolidSharpDuotone,
    "thin": HeadSideMedicalIconThinSharpDuotone,
  },
};

export const HeadSideMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
