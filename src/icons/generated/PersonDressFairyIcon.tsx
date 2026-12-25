import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonDressFairyIconLight as PersonDressFairyIconLightClassic, PersonDressFairyIconRegular as PersonDressFairyIconRegularClassic, PersonDressFairyIconSolid as PersonDressFairyIconSolidClassic, PersonDressFairyIconThin as PersonDressFairyIconThinClassic } from "../static/classic/p.js";
import { PersonDressFairyIconDefault as PersonDressFairyIconDefaultDuotone, PersonDressFairyIconLight as PersonDressFairyIconLightDuotone, PersonDressFairyIconRegular as PersonDressFairyIconRegularDuotone, PersonDressFairyIconThin as PersonDressFairyIconThinDuotone } from "../static/duotone/p.js";
import { PersonDressFairyIconLight as PersonDressFairyIconLightSharp, PersonDressFairyIconRegular as PersonDressFairyIconRegularSharp, PersonDressFairyIconSolid as PersonDressFairyIconSolidSharp, PersonDressFairyIconThin as PersonDressFairyIconThinSharp } from "../static/sharp/p.js";
import { PersonDressFairyIconLight as PersonDressFairyIconLightSharpDuotone, PersonDressFairyIconRegular as PersonDressFairyIconRegularSharpDuotone, PersonDressFairyIconSolid as PersonDressFairyIconSolidSharpDuotone, PersonDressFairyIconThin as PersonDressFairyIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonDressFairyIconLightClassic,
    "regular": PersonDressFairyIconRegularClassic,
    "solid": PersonDressFairyIconSolidClassic,
    "thin": PersonDressFairyIconThinClassic,
  },
  "duotone": {
    "default": PersonDressFairyIconDefaultDuotone,
    "light": PersonDressFairyIconLightDuotone,
    "regular": PersonDressFairyIconRegularDuotone,
    "thin": PersonDressFairyIconThinDuotone,
  },
  "sharp": {
    "light": PersonDressFairyIconLightSharp,
    "regular": PersonDressFairyIconRegularSharp,
    "solid": PersonDressFairyIconSolidSharp,
    "thin": PersonDressFairyIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonDressFairyIconLightSharpDuotone,
    "regular": PersonDressFairyIconRegularSharpDuotone,
    "solid": PersonDressFairyIconSolidSharpDuotone,
    "thin": PersonDressFairyIconThinSharpDuotone,
  },
};

export const PersonDressFairyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
