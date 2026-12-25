import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NoteMedicalIconLight as NoteMedicalIconLightClassic, NoteMedicalIconRegular as NoteMedicalIconRegularClassic, NoteMedicalIconSolid as NoteMedicalIconSolidClassic, NoteMedicalIconThin as NoteMedicalIconThinClassic } from "../static/classic/n.js";
import { NoteMedicalIconDefault as NoteMedicalIconDefaultDuotone, NoteMedicalIconLight as NoteMedicalIconLightDuotone, NoteMedicalIconRegular as NoteMedicalIconRegularDuotone, NoteMedicalIconThin as NoteMedicalIconThinDuotone } from "../static/duotone/n.js";
import { NoteMedicalIconLight as NoteMedicalIconLightSharp, NoteMedicalIconRegular as NoteMedicalIconRegularSharp, NoteMedicalIconSolid as NoteMedicalIconSolidSharp, NoteMedicalIconThin as NoteMedicalIconThinSharp } from "../static/sharp/n.js";
import { NoteMedicalIconLight as NoteMedicalIconLightSharpDuotone, NoteMedicalIconRegular as NoteMedicalIconRegularSharpDuotone, NoteMedicalIconSolid as NoteMedicalIconSolidSharpDuotone, NoteMedicalIconThin as NoteMedicalIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NoteMedicalIconLightClassic,
    "regular": NoteMedicalIconRegularClassic,
    "solid": NoteMedicalIconSolidClassic,
    "thin": NoteMedicalIconThinClassic,
  },
  "duotone": {
    "default": NoteMedicalIconDefaultDuotone,
    "light": NoteMedicalIconLightDuotone,
    "regular": NoteMedicalIconRegularDuotone,
    "thin": NoteMedicalIconThinDuotone,
  },
  "sharp": {
    "light": NoteMedicalIconLightSharp,
    "regular": NoteMedicalIconRegularSharp,
    "solid": NoteMedicalIconSolidSharp,
    "thin": NoteMedicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": NoteMedicalIconLightSharpDuotone,
    "regular": NoteMedicalIconRegularSharpDuotone,
    "solid": NoteMedicalIconSolidSharpDuotone,
    "thin": NoteMedicalIconThinSharpDuotone,
  },
};

export const NoteMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
