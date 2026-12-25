import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonDressSimpleIconLight as PersonDressSimpleIconLightClassic, PersonDressSimpleIconRegular as PersonDressSimpleIconRegularClassic, PersonDressSimpleIconSolid as PersonDressSimpleIconSolidClassic, PersonDressSimpleIconThin as PersonDressSimpleIconThinClassic } from "../static/classic/p.js";
import { PersonDressSimpleIconDefault as PersonDressSimpleIconDefaultDuotone, PersonDressSimpleIconLight as PersonDressSimpleIconLightDuotone, PersonDressSimpleIconRegular as PersonDressSimpleIconRegularDuotone, PersonDressSimpleIconThin as PersonDressSimpleIconThinDuotone } from "../static/duotone/p.js";
import { PersonDressSimpleIconLight as PersonDressSimpleIconLightSharp, PersonDressSimpleIconRegular as PersonDressSimpleIconRegularSharp, PersonDressSimpleIconSolid as PersonDressSimpleIconSolidSharp, PersonDressSimpleIconThin as PersonDressSimpleIconThinSharp } from "../static/sharp/p.js";
import { PersonDressSimpleIconLight as PersonDressSimpleIconLightSharpDuotone, PersonDressSimpleIconRegular as PersonDressSimpleIconRegularSharpDuotone, PersonDressSimpleIconSolid as PersonDressSimpleIconSolidSharpDuotone, PersonDressSimpleIconThin as PersonDressSimpleIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonDressSimpleIconLightClassic,
    "regular": PersonDressSimpleIconRegularClassic,
    "solid": PersonDressSimpleIconSolidClassic,
    "thin": PersonDressSimpleIconThinClassic,
  },
  "duotone": {
    "default": PersonDressSimpleIconDefaultDuotone,
    "light": PersonDressSimpleIconLightDuotone,
    "regular": PersonDressSimpleIconRegularDuotone,
    "thin": PersonDressSimpleIconThinDuotone,
  },
  "sharp": {
    "light": PersonDressSimpleIconLightSharp,
    "regular": PersonDressSimpleIconRegularSharp,
    "solid": PersonDressSimpleIconSolidSharp,
    "thin": PersonDressSimpleIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonDressSimpleIconLightSharpDuotone,
    "regular": PersonDressSimpleIconRegularSharpDuotone,
    "solid": PersonDressSimpleIconSolidSharpDuotone,
    "thin": PersonDressSimpleIconThinSharpDuotone,
  },
};

export const PersonDressSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
