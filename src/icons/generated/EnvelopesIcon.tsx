import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EnvelopesIconLight as EnvelopesIconLightClassic, EnvelopesIconRegular as EnvelopesIconRegularClassic, EnvelopesIconSolid as EnvelopesIconSolidClassic, EnvelopesIconThin as EnvelopesIconThinClassic } from "../static/classic/e.js";
import { EnvelopesIconDefault as EnvelopesIconDefaultDuotone, EnvelopesIconLight as EnvelopesIconLightDuotone, EnvelopesIconRegular as EnvelopesIconRegularDuotone, EnvelopesIconThin as EnvelopesIconThinDuotone } from "../static/duotone/e.js";
import { EnvelopesIconLight as EnvelopesIconLightSharp, EnvelopesIconRegular as EnvelopesIconRegularSharp, EnvelopesIconSolid as EnvelopesIconSolidSharp, EnvelopesIconThin as EnvelopesIconThinSharp } from "../static/sharp/e.js";
import { EnvelopesIconLight as EnvelopesIconLightSharpDuotone, EnvelopesIconRegular as EnvelopesIconRegularSharpDuotone, EnvelopesIconSolid as EnvelopesIconSolidSharpDuotone, EnvelopesIconThin as EnvelopesIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EnvelopesIconLightClassic,
    "regular": EnvelopesIconRegularClassic,
    "solid": EnvelopesIconSolidClassic,
    "thin": EnvelopesIconThinClassic,
  },
  "duotone": {
    "default": EnvelopesIconDefaultDuotone,
    "light": EnvelopesIconLightDuotone,
    "regular": EnvelopesIconRegularDuotone,
    "thin": EnvelopesIconThinDuotone,
  },
  "sharp": {
    "light": EnvelopesIconLightSharp,
    "regular": EnvelopesIconRegularSharp,
    "solid": EnvelopesIconSolidSharp,
    "thin": EnvelopesIconThinSharp,
  },
  "sharp-duotone": {
    "light": EnvelopesIconLightSharpDuotone,
    "regular": EnvelopesIconRegularSharpDuotone,
    "solid": EnvelopesIconSolidSharpDuotone,
    "thin": EnvelopesIconThinSharpDuotone,
  },
};

export const EnvelopesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
