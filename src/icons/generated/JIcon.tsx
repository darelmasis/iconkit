import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { JIconLight as JIconLightClassic, JIconRegular as JIconRegularClassic, JIconSolid as JIconSolidClassic, JIconThin as JIconThinClassic } from "../static/classic/j.js";
import { JIconLight as JIconLightDuotone, JIconRegular as JIconRegularDuotone, JIconThin as JIconThinDuotone } from "../static/duotone/j.js";
import { JIconLight as JIconLightSharp, JIconRegular as JIconRegularSharp, JIconSolid as JIconSolidSharp, JIconThin as JIconThinSharp } from "../static/sharp/j.js";
import { JIconLight as JIconLightSharpDuotone, JIconRegular as JIconRegularSharpDuotone, JIconThin as JIconThinSharpDuotone } from "../static/sharp-duotone/j.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": JIconLightClassic,
    "regular": JIconRegularClassic,
    "solid": JIconSolidClassic,
    "thin": JIconThinClassic,
  },
  "duotone": {
    "light": JIconLightDuotone,
    "regular": JIconRegularDuotone,
    "thin": JIconThinDuotone,
  },
  "sharp": {
    "light": JIconLightSharp,
    "regular": JIconRegularSharp,
    "solid": JIconSolidSharp,
    "thin": JIconThinSharp,
  },
  "sharp-duotone": {
    "light": JIconLightSharpDuotone,
    "regular": JIconRegularSharpDuotone,
    "thin": JIconThinSharpDuotone,
  },
};

export const JIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
