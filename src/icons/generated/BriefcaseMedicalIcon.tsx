import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BriefcaseMedicalIconLight as BriefcaseMedicalIconLightClassic, BriefcaseMedicalIconRegular as BriefcaseMedicalIconRegularClassic, BriefcaseMedicalIconSolid as BriefcaseMedicalIconSolidClassic, BriefcaseMedicalIconThin as BriefcaseMedicalIconThinClassic } from "../static/classic/b.js";
import { BriefcaseMedicalIconDefault as BriefcaseMedicalIconDefaultDuotone, BriefcaseMedicalIconLight as BriefcaseMedicalIconLightDuotone, BriefcaseMedicalIconRegular as BriefcaseMedicalIconRegularDuotone, BriefcaseMedicalIconThin as BriefcaseMedicalIconThinDuotone } from "../static/duotone/b.js";
import { BriefcaseMedicalIconLight as BriefcaseMedicalIconLightSharp, BriefcaseMedicalIconRegular as BriefcaseMedicalIconRegularSharp, BriefcaseMedicalIconSolid as BriefcaseMedicalIconSolidSharp, BriefcaseMedicalIconThin as BriefcaseMedicalIconThinSharp } from "../static/sharp/b.js";
import { BriefcaseMedicalIconLight as BriefcaseMedicalIconLightSharpDuotone, BriefcaseMedicalIconRegular as BriefcaseMedicalIconRegularSharpDuotone, BriefcaseMedicalIconSolid as BriefcaseMedicalIconSolidSharpDuotone, BriefcaseMedicalIconThin as BriefcaseMedicalIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BriefcaseMedicalIconLightClassic,
    "regular": BriefcaseMedicalIconRegularClassic,
    "solid": BriefcaseMedicalIconSolidClassic,
    "thin": BriefcaseMedicalIconThinClassic,
  },
  "duotone": {
    "default": BriefcaseMedicalIconDefaultDuotone,
    "light": BriefcaseMedicalIconLightDuotone,
    "regular": BriefcaseMedicalIconRegularDuotone,
    "thin": BriefcaseMedicalIconThinDuotone,
  },
  "sharp": {
    "light": BriefcaseMedicalIconLightSharp,
    "regular": BriefcaseMedicalIconRegularSharp,
    "solid": BriefcaseMedicalIconSolidSharp,
    "thin": BriefcaseMedicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": BriefcaseMedicalIconLightSharpDuotone,
    "regular": BriefcaseMedicalIconRegularSharpDuotone,
    "solid": BriefcaseMedicalIconSolidSharpDuotone,
    "thin": BriefcaseMedicalIconThinSharpDuotone,
  },
};

export const BriefcaseMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
