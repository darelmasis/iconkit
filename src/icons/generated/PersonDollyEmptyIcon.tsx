import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonDollyEmptyIconLight as PersonDollyEmptyIconLightClassic, PersonDollyEmptyIconRegular as PersonDollyEmptyIconRegularClassic, PersonDollyEmptyIconSolid as PersonDollyEmptyIconSolidClassic, PersonDollyEmptyIconThin as PersonDollyEmptyIconThinClassic } from "../static/classic/p.js";
import { PersonDollyEmptyIconDefault as PersonDollyEmptyIconDefaultDuotone, PersonDollyEmptyIconLight as PersonDollyEmptyIconLightDuotone, PersonDollyEmptyIconRegular as PersonDollyEmptyIconRegularDuotone, PersonDollyEmptyIconThin as PersonDollyEmptyIconThinDuotone } from "../static/duotone/p.js";
import { PersonDollyEmptyIconLight as PersonDollyEmptyIconLightSharp, PersonDollyEmptyIconRegular as PersonDollyEmptyIconRegularSharp, PersonDollyEmptyIconSolid as PersonDollyEmptyIconSolidSharp, PersonDollyEmptyIconThin as PersonDollyEmptyIconThinSharp } from "../static/sharp/p.js";
import { PersonDollyEmptyIconLight as PersonDollyEmptyIconLightSharpDuotone, PersonDollyEmptyIconRegular as PersonDollyEmptyIconRegularSharpDuotone, PersonDollyEmptyIconSolid as PersonDollyEmptyIconSolidSharpDuotone, PersonDollyEmptyIconThin as PersonDollyEmptyIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonDollyEmptyIconLightClassic,
    "regular": PersonDollyEmptyIconRegularClassic,
    "solid": PersonDollyEmptyIconSolidClassic,
    "thin": PersonDollyEmptyIconThinClassic,
  },
  "duotone": {
    "default": PersonDollyEmptyIconDefaultDuotone,
    "light": PersonDollyEmptyIconLightDuotone,
    "regular": PersonDollyEmptyIconRegularDuotone,
    "thin": PersonDollyEmptyIconThinDuotone,
  },
  "sharp": {
    "light": PersonDollyEmptyIconLightSharp,
    "regular": PersonDollyEmptyIconRegularSharp,
    "solid": PersonDollyEmptyIconSolidSharp,
    "thin": PersonDollyEmptyIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonDollyEmptyIconLightSharpDuotone,
    "regular": PersonDollyEmptyIconRegularSharpDuotone,
    "solid": PersonDollyEmptyIconSolidSharpDuotone,
    "thin": PersonDollyEmptyIconThinSharpDuotone,
  },
};

export const PersonDollyEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
