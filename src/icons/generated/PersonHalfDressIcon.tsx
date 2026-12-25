import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonHalfDressIconLight as PersonHalfDressIconLightClassic, PersonHalfDressIconRegular as PersonHalfDressIconRegularClassic, PersonHalfDressIconSolid as PersonHalfDressIconSolidClassic, PersonHalfDressIconThin as PersonHalfDressIconThinClassic } from "../static/classic/p.js";
import { PersonHalfDressIconDefault as PersonHalfDressIconDefaultDuotone, PersonHalfDressIconLight as PersonHalfDressIconLightDuotone, PersonHalfDressIconRegular as PersonHalfDressIconRegularDuotone, PersonHalfDressIconThin as PersonHalfDressIconThinDuotone } from "../static/duotone/p.js";
import { PersonHalfDressIconLight as PersonHalfDressIconLightSharp, PersonHalfDressIconRegular as PersonHalfDressIconRegularSharp, PersonHalfDressIconSolid as PersonHalfDressIconSolidSharp, PersonHalfDressIconThin as PersonHalfDressIconThinSharp } from "../static/sharp/p.js";
import { PersonHalfDressIconLight as PersonHalfDressIconLightSharpDuotone, PersonHalfDressIconRegular as PersonHalfDressIconRegularSharpDuotone, PersonHalfDressIconSolid as PersonHalfDressIconSolidSharpDuotone, PersonHalfDressIconThin as PersonHalfDressIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonHalfDressIconLightClassic,
    "regular": PersonHalfDressIconRegularClassic,
    "solid": PersonHalfDressIconSolidClassic,
    "thin": PersonHalfDressIconThinClassic,
  },
  "duotone": {
    "default": PersonHalfDressIconDefaultDuotone,
    "light": PersonHalfDressIconLightDuotone,
    "regular": PersonHalfDressIconRegularDuotone,
    "thin": PersonHalfDressIconThinDuotone,
  },
  "sharp": {
    "light": PersonHalfDressIconLightSharp,
    "regular": PersonHalfDressIconRegularSharp,
    "solid": PersonHalfDressIconSolidSharp,
    "thin": PersonHalfDressIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonHalfDressIconLightSharpDuotone,
    "regular": PersonHalfDressIconRegularSharpDuotone,
    "solid": PersonHalfDressIconSolidSharpDuotone,
    "thin": PersonHalfDressIconThinSharpDuotone,
  },
};

export const PersonHalfDressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
