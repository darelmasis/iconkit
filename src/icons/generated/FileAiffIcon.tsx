import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileAiffIconLight as FileAiffIconLightClassic, FileAiffIconRegular as FileAiffIconRegularClassic, FileAiffIconSolid as FileAiffIconSolidClassic, FileAiffIconThin as FileAiffIconThinClassic } from "../static/classic/f.js";
import { FileAiffIconDefault as FileAiffIconDefaultDuotone, FileAiffIconLight as FileAiffIconLightDuotone, FileAiffIconRegular as FileAiffIconRegularDuotone, FileAiffIconThin as FileAiffIconThinDuotone } from "../static/duotone/f.js";
import { FileAiffIconLight as FileAiffIconLightSharp, FileAiffIconRegular as FileAiffIconRegularSharp, FileAiffIconSolid as FileAiffIconSolidSharp, FileAiffIconThin as FileAiffIconThinSharp } from "../static/sharp/f.js";
import { FileAiffIconLight as FileAiffIconLightSharpDuotone, FileAiffIconRegular as FileAiffIconRegularSharpDuotone, FileAiffIconSolid as FileAiffIconSolidSharpDuotone, FileAiffIconThin as FileAiffIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileAiffIconLightClassic,
    "regular": FileAiffIconRegularClassic,
    "solid": FileAiffIconSolidClassic,
    "thin": FileAiffIconThinClassic,
  },
  "duotone": {
    "default": FileAiffIconDefaultDuotone,
    "light": FileAiffIconLightDuotone,
    "regular": FileAiffIconRegularDuotone,
    "thin": FileAiffIconThinDuotone,
  },
  "sharp": {
    "light": FileAiffIconLightSharp,
    "regular": FileAiffIconRegularSharp,
    "solid": FileAiffIconSolidSharp,
    "thin": FileAiffIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileAiffIconLightSharpDuotone,
    "regular": FileAiffIconRegularSharpDuotone,
    "solid": FileAiffIconSolidSharpDuotone,
    "thin": FileAiffIconThinSharpDuotone,
  },
};

export const FileAiffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
