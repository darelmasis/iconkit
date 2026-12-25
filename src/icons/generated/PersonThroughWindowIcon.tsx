import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonThroughWindowIconLight as PersonThroughWindowIconLightClassic, PersonThroughWindowIconRegular as PersonThroughWindowIconRegularClassic, PersonThroughWindowIconSolid as PersonThroughWindowIconSolidClassic, PersonThroughWindowIconThin as PersonThroughWindowIconThinClassic } from "../static/classic/p.js";
import { PersonThroughWindowIconDefault as PersonThroughWindowIconDefaultDuotone, PersonThroughWindowIconLight as PersonThroughWindowIconLightDuotone, PersonThroughWindowIconRegular as PersonThroughWindowIconRegularDuotone, PersonThroughWindowIconThin as PersonThroughWindowIconThinDuotone } from "../static/duotone/p.js";
import { PersonThroughWindowIconLight as PersonThroughWindowIconLightSharp, PersonThroughWindowIconRegular as PersonThroughWindowIconRegularSharp, PersonThroughWindowIconSolid as PersonThroughWindowIconSolidSharp, PersonThroughWindowIconThin as PersonThroughWindowIconThinSharp } from "../static/sharp/p.js";
import { PersonThroughWindowIconLight as PersonThroughWindowIconLightSharpDuotone, PersonThroughWindowIconRegular as PersonThroughWindowIconRegularSharpDuotone, PersonThroughWindowIconSolid as PersonThroughWindowIconSolidSharpDuotone, PersonThroughWindowIconThin as PersonThroughWindowIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonThroughWindowIconLightClassic,
    "regular": PersonThroughWindowIconRegularClassic,
    "solid": PersonThroughWindowIconSolidClassic,
    "thin": PersonThroughWindowIconThinClassic,
  },
  "duotone": {
    "default": PersonThroughWindowIconDefaultDuotone,
    "light": PersonThroughWindowIconLightDuotone,
    "regular": PersonThroughWindowIconRegularDuotone,
    "thin": PersonThroughWindowIconThinDuotone,
  },
  "sharp": {
    "light": PersonThroughWindowIconLightSharp,
    "regular": PersonThroughWindowIconRegularSharp,
    "solid": PersonThroughWindowIconSolidSharp,
    "thin": PersonThroughWindowIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonThroughWindowIconLightSharpDuotone,
    "regular": PersonThroughWindowIconRegularSharpDuotone,
    "solid": PersonThroughWindowIconSolidSharpDuotone,
    "thin": PersonThroughWindowIconThinSharpDuotone,
  },
};

export const PersonThroughWindowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
