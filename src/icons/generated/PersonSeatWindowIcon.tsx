import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonSeatWindowIconLight as PersonSeatWindowIconLightClassic, PersonSeatWindowIconRegular as PersonSeatWindowIconRegularClassic, PersonSeatWindowIconSolid as PersonSeatWindowIconSolidClassic, PersonSeatWindowIconThin as PersonSeatWindowIconThinClassic } from "../static/classic/p.js";
import { PersonSeatWindowIconDefault as PersonSeatWindowIconDefaultDuotone, PersonSeatWindowIconLight as PersonSeatWindowIconLightDuotone, PersonSeatWindowIconRegular as PersonSeatWindowIconRegularDuotone, PersonSeatWindowIconThin as PersonSeatWindowIconThinDuotone } from "../static/duotone/p.js";
import { PersonSeatWindowIconLight as PersonSeatWindowIconLightSharp, PersonSeatWindowIconRegular as PersonSeatWindowIconRegularSharp, PersonSeatWindowIconSolid as PersonSeatWindowIconSolidSharp, PersonSeatWindowIconThin as PersonSeatWindowIconThinSharp } from "../static/sharp/p.js";
import { PersonSeatWindowIconLight as PersonSeatWindowIconLightSharpDuotone, PersonSeatWindowIconRegular as PersonSeatWindowIconRegularSharpDuotone, PersonSeatWindowIconSolid as PersonSeatWindowIconSolidSharpDuotone, PersonSeatWindowIconThin as PersonSeatWindowIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonSeatWindowIconLightClassic,
    "regular": PersonSeatWindowIconRegularClassic,
    "solid": PersonSeatWindowIconSolidClassic,
    "thin": PersonSeatWindowIconThinClassic,
  },
  "duotone": {
    "default": PersonSeatWindowIconDefaultDuotone,
    "light": PersonSeatWindowIconLightDuotone,
    "regular": PersonSeatWindowIconRegularDuotone,
    "thin": PersonSeatWindowIconThinDuotone,
  },
  "sharp": {
    "light": PersonSeatWindowIconLightSharp,
    "regular": PersonSeatWindowIconRegularSharp,
    "solid": PersonSeatWindowIconSolidSharp,
    "thin": PersonSeatWindowIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonSeatWindowIconLightSharpDuotone,
    "regular": PersonSeatWindowIconRegularSharpDuotone,
    "solid": PersonSeatWindowIconSolidSharpDuotone,
    "thin": PersonSeatWindowIconThinSharpDuotone,
  },
};

export const PersonSeatWindowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
