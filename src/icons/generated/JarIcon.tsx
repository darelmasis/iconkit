import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { JarIconLight as JarIconLightClassic, JarIconRegular as JarIconRegularClassic, JarIconSolid as JarIconSolidClassic, JarIconThin as JarIconThinClassic } from "../static/classic/j.js";
import { JarIconDefault as JarIconDefaultDuotone, JarIconLight as JarIconLightDuotone, JarIconRegular as JarIconRegularDuotone, JarIconThin as JarIconThinDuotone } from "../static/duotone/j.js";
import { JarIconLight as JarIconLightSharp, JarIconRegular as JarIconRegularSharp, JarIconSolid as JarIconSolidSharp, JarIconThin as JarIconThinSharp } from "../static/sharp/j.js";
import { JarIconLight as JarIconLightSharpDuotone, JarIconRegular as JarIconRegularSharpDuotone, JarIconSolid as JarIconSolidSharpDuotone, JarIconThin as JarIconThinSharpDuotone } from "../static/sharp-duotone/j.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": JarIconLightClassic,
    "regular": JarIconRegularClassic,
    "solid": JarIconSolidClassic,
    "thin": JarIconThinClassic,
  },
  "duotone": {
    "default": JarIconDefaultDuotone,
    "light": JarIconLightDuotone,
    "regular": JarIconRegularDuotone,
    "thin": JarIconThinDuotone,
  },
  "sharp": {
    "light": JarIconLightSharp,
    "regular": JarIconRegularSharp,
    "solid": JarIconSolidSharp,
    "thin": JarIconThinSharp,
  },
  "sharp-duotone": {
    "light": JarIconLightSharpDuotone,
    "regular": JarIconRegularSharpDuotone,
    "solid": JarIconSolidSharpDuotone,
    "thin": JarIconThinSharpDuotone,
  },
};

export const JarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
