import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonDollyIconLight as PersonDollyIconLightClassic, PersonDollyIconRegular as PersonDollyIconRegularClassic, PersonDollyIconSolid as PersonDollyIconSolidClassic, PersonDollyIconThin as PersonDollyIconThinClassic } from "../static/classic/p.js";
import { PersonDollyIconDefault as PersonDollyIconDefaultDuotone, PersonDollyIconLight as PersonDollyIconLightDuotone, PersonDollyIconRegular as PersonDollyIconRegularDuotone, PersonDollyIconThin as PersonDollyIconThinDuotone } from "../static/duotone/p.js";
import { PersonDollyIconLight as PersonDollyIconLightSharp, PersonDollyIconRegular as PersonDollyIconRegularSharp, PersonDollyIconSolid as PersonDollyIconSolidSharp, PersonDollyIconThin as PersonDollyIconThinSharp } from "../static/sharp/p.js";
import { PersonDollyIconLight as PersonDollyIconLightSharpDuotone, PersonDollyIconRegular as PersonDollyIconRegularSharpDuotone, PersonDollyIconSolid as PersonDollyIconSolidSharpDuotone, PersonDollyIconThin as PersonDollyIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonDollyIconLightClassic,
    "regular": PersonDollyIconRegularClassic,
    "solid": PersonDollyIconSolidClassic,
    "thin": PersonDollyIconThinClassic,
  },
  "duotone": {
    "default": PersonDollyIconDefaultDuotone,
    "light": PersonDollyIconLightDuotone,
    "regular": PersonDollyIconRegularDuotone,
    "thin": PersonDollyIconThinDuotone,
  },
  "sharp": {
    "light": PersonDollyIconLightSharp,
    "regular": PersonDollyIconRegularSharp,
    "solid": PersonDollyIconSolidSharp,
    "thin": PersonDollyIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonDollyIconLightSharpDuotone,
    "regular": PersonDollyIconRegularSharpDuotone,
    "solid": PersonDollyIconSolidSharpDuotone,
    "thin": PersonDollyIconThinSharpDuotone,
  },
};

export const PersonDollyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
